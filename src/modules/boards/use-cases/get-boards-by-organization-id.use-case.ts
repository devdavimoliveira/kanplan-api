import { eq } from 'drizzle-orm'
import { db } from '@/infra/db'
import { organizations } from '@/infra/db/schema/organizations'
import type { BoardsRepository } from '../repositories/boards-repository'

export class GetBoardsByOrganizationIdUseCase {
	constructor(private boardsRepository: BoardsRepository) {}

	async execute(organizationId: string) {
		const organizationExists = await db
			.select()
			.from(organizations)
			.where(eq(organizations.id, organizationId))

		if (!organizationExists.length) {
			throw new Error('Organization not found')
		}

		const boards =
			await this.boardsRepository.getBoardsByOrganizationId(organizationId)

		return boards
	}
}
