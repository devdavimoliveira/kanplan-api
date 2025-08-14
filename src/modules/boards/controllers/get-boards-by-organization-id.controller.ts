import type { FastifyReply, FastifyRequest } from 'fastify'
import z from 'zod'
import { makeGetBoardsByOrganizationIdUseCase } from '../factories/make-get-boards-by-organization-id-use-case'

export async function getBoardsByOrganizationIdController(
	request: FastifyRequest,
	reply: FastifyReply
) {
	const getBoardsByOrganizationIdBodySchema = z.object({
		organizationId: z.string(),
	})

	const { organizationId } = getBoardsByOrganizationIdBodySchema.parse(
		request.params
	)

	try {
		const getBoardsByOrganizationIdUseCase =
			makeGetBoardsByOrganizationIdUseCase()

		const boards =
			await getBoardsByOrganizationIdUseCase.execute(organizationId)

		reply.code(200).send(boards)
	} catch {
		throw new Error('Erro ao buscar quadros')
	}
}
