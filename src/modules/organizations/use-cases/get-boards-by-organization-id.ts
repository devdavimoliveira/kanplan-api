import type { User } from 'better-auth'
import { eq } from 'drizzle-orm'
import { getUserMembership } from '@/infra/auth/permissions'
import { db } from '@/infra/db'
import { organizations } from '@/infra/db/schema/organizations'
import type { Board } from '@/modules/boards/entities/board.entity'
import type { BoardsRepository } from '@/modules/boards/repositories/boards-repository'
import { type Either, left, right } from '@/shared/errors/either'
import { ForbiddenException } from '@/shared/errors/forbidden-exception'
import { NotFoundException } from '@/shared/errors/not-found-exception'

export class GetBoardsByOrganizationIdUseCase {
	constructor(private boardsRepository: BoardsRepository) {}

	async execute(
		organizationId: string,
		user: User
	): Promise<Either<NotFoundException, Board[]>> {
		const membership = await getUserMembership({
			userId: user.id,
			organizationId,
		})

		if (!membership) {
			return left(
				new ForbiddenException('Você não pertence a essa organização')
			)
		}

		const organizationExists = await db
			.select()
			.from(organizations)
			.where(eq(organizations.id, organizationId))

		if (!organizationExists.length) {
			return left(new NotFoundException('Organização não encontrada'))
		}

		const boards =
			await this.boardsRepository.getBoardsByOrganizationId(organizationId)

		if (boards.isLeft()) {
			return left(boards.value)
		}

		return right(boards.value)
	}
}
