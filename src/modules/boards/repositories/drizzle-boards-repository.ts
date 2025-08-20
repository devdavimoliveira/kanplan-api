import { DrizzleQueryError, desc, eq } from 'drizzle-orm'
import { DatabaseError } from 'pg'
import { db } from '@/infra/db'
import { boards } from '@/infra/db/schema/boards'
import { ConflictException } from '@/shared/errors/conflict-exception'
import { type Either, left, right } from '@/shared/errors/either'
import type { HttpException } from '@/shared/errors/http-exception'
import { InternalDatabaseErrorException } from '@/shared/errors/internal-database-error-exception'
import type { CreateBoardDTO } from '../dto/create-board.dto'
import type { Board } from '../entities/board.entity'
import type { BoardsRepository } from './boards-repository'

export class DrizzleBoardsRepository implements BoardsRepository {
	async create(data: CreateBoardDTO): Promise<Either<HttpException, Board>> {
		try {
			const result = await db.insert(boards).values(data).returning()

			return right(result[0])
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
}
