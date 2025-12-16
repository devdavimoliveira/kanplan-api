import { asc, DrizzleQueryError, eq } from 'drizzle-orm'
import { DatabaseError } from 'pg'
import { db } from '@/infra/db'
import { columns } from '@/infra/db/schema/columns'
import { ConflictException } from '@/shared/errors/conflict-exception'
import { type Either, left, right } from '@/shared/errors/either'
import type { HttpException } from '@/shared/errors/http-exception'
import { InternalDatabaseErrorException } from '@/shared/errors/internal-database-error-exception'
import type { CreateColumnDTO } from '../dto/create-column.dto'
import type { Column } from '../entities/column.entity'
import type { ColumnsRepository } from './columns-repository'

export class DrizzleColumnsRepository implements ColumnsRepository {
	async create(data: CreateColumnDTO): Promise<Either<HttpException, Column>> {
		try {
			const { id, title, position, boardId } = data

			const [result] = await db
				.insert(columns)
				.values({
					id,
					title,
					position: position.toString(),
					boardId,
				})
				.returning()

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

	async getColumnById(
		columnId: string
	): Promise<Either<HttpException, Column>> {
		try {
			const [result] = await db
				.select()
				.from(columns)
				.where(eq(columns.id, columnId))

			return right(result)
		} catch {
			return left(new InternalDatabaseErrorException())
		}
	}

	async getColumnsByBoardId(
		boardId: string
	): Promise<Either<HttpException, Column[]>> {
		try {
			const result = await db
				.select()
				.from(columns)
				.where(eq(columns.boardId, boardId))
				.orderBy(asc(columns.position))

			return right(result)
		} catch {
			return left(new InternalDatabaseErrorException())
		}
	}
}
