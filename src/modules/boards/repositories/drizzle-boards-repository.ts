import { DrizzleQueryError, desc, eq, sql } from 'drizzle-orm'
import { DatabaseError } from 'pg'
import { db } from '@/infra/db'
import { boards } from '@/infra/db/schema/boards'
import { membersToBoards } from '@/infra/db/schema/members-to-boards'
import { ConflictException } from '@/shared/errors/conflict-exception'
import { type Either, left, right } from '@/shared/errors/either'
import type { HttpException } from '@/shared/errors/http-exception'
import { InternalDatabaseErrorException } from '@/shared/errors/internal-database-error-exception'
import type { CreateBoardDTO } from '../dto/create-board.dto'
import type { GetBoardWithDetailsByIdDTO } from '../dto/get-board-with-details-by-id.dto'
import type { Board } from '../entities/board.entity'
import type { BoardsRepository } from './boards-repository'

export class DrizzleBoardsRepository implements BoardsRepository {
	async create(data: CreateBoardDTO): Promise<Either<HttpException, Board>> {
		const { id, name, highlightColor, organizationId, memberId } = data

		try {
			const result = await db.transaction(async tx => {
				const board = (
					await tx
						.insert(boards)
						.values({ id, name, highlightColor, organizationId })
						.returning()
				)[0]

				await tx
					.insert(membersToBoards)
					.values({ boardId: board.id, memberId, role: 'OWNER' })

				return board
			})

			return right(result)
		} catch (error) {
			if (error instanceof DrizzleQueryError) {
				if (error.cause instanceof DatabaseError) {
					if (error.cause.code === '23505') {
						return left(new ConflictException(error.cause.message))
					}
				}
			}

			return left(new InternalDatabaseErrorException())
		}
	}

	async getBoardsByOrganizationId(
		organizationId: string
	): Promise<Either<HttpException, Board[]>> {
		try {
			const result = await db
				.select()
				.from(boards)
				.where(eq(boards.organizationId, organizationId))
				.orderBy(desc(boards.createdAt))

			return right(result)
		} catch (error) {
			if (error instanceof DrizzleQueryError) {
				if (error.cause instanceof DatabaseError) {
					return left(new InternalDatabaseErrorException(error.cause.message))
				}
			}

			return left(new InternalDatabaseErrorException())
		}
	}

	async getBoardWithDetailsById(
		boardId: string
	): Promise<Either<HttpException, GetBoardWithDetailsByIdDTO | null>> {
		try {
			const result = await db.execute<GetBoardWithDetailsByIdDTO>(sql`
						SELECT 
						b.id,
						b.name,
						b.highlight_color as "highlightColor",
						b.organization_id as "organizationId",
						COALESCE(
							json_agg(
									json_build_object(
											'id', c.id,
											'title', c.title,
											'position', c.position,
											'tasks', COALESCE(t.tasks, '[]'::json)
									)
							) FILTER (WHERE c.id IS NOT NULL),
							'[]'::json
						) AS columns
						FROM boards b
						LEFT JOIN columns c
							ON b.id = c.board_id
						LEFT JOIN LATERAL (
							SELECT json_agg(
											json_build_object(
													'id', t.id,
													'description', t.description,
													'position', t.position,
													'markingColor', t.marking_color,
													'createdBy', t.created_by,
													'assignedBy', t.assigned_by,
													'assignedUser', CASE WHEN ua.id IS NOT NULL 
														THEN json_build_object('id', ua.id, 'name', ua.name, 'image', ua.image)
													END,
													'createdUser', CASE WHEN uc.id IS NOT NULL 
														THEN json_build_object('id', uc.id, 'name', uc.name, 'image', uc.image)
													END
											) ORDER BY t.position ASC
									) AS tasks
							FROM tasks t
							LEFT JOIN users ua
                ON t.assigned_by = ua.id
							LEFT JOIN users uc
                ON t.created_by = uc.id
							WHERE t.column_id = c.id
						) t ON true
						WHERE b.id = ${boardId}
						GROUP BY b.id, b.name;
					`)

			const [board] = result.rows

			return right(board ?? null)
		} catch (error) {
			if (error instanceof DrizzleQueryError) {
				if (error.cause instanceof DatabaseError) {
					return left(new InternalDatabaseErrorException(error.cause.message))
				}
			}

			return left(new InternalDatabaseErrorException())
		}
	}

	async getBoardById(
		boardId: string
	): Promise<Either<HttpException, Board | null>> {
		try {
			const [result] = await db
				.select()
				.from(boards)
				.where(eq(boards.id, boardId))

			return right(result ?? null)
		} catch (error) {
			if (error instanceof DrizzleQueryError) {
				if (error.cause instanceof DatabaseError) {
					return left(new InternalDatabaseErrorException(error.cause.message))
				}
			}

			return left(new InternalDatabaseErrorException())
		}
	}
}
