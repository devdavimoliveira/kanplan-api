import type { FastifyReply, FastifyRequest } from 'fastify'
import z from 'zod'
import { handleEither } from '@/shared/errors/either'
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

	const getBoardsByOrganizationIdUseCase =
		makeGetBoardsByOrganizationIdUseCase()

	const result = await getBoardsByOrganizationIdUseCase.execute(organizationId)

	handleEither(
		result,
		error => reply.status(error.statusCode).send(error),
		value => reply.status(200).send(value)
	)
}
