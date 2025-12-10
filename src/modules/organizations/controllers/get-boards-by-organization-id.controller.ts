import type { FastifyReply, FastifyRequest } from 'fastify'
import type z from 'zod'
import { handleEither } from '@/shared/errors/either'
import { makeGetBoardsByOrganizationIdUseCase } from '../factories/make-get-boards-by-organization-id-use-case'
import type { getBoardsByOrganizationIdSchema } from '../schemas/get-boards-by-organization-id.schema'

export async function getBoardsByOrganizationIdController(
	request: FastifyRequest<{
		Params: z.infer<typeof getBoardsByOrganizationIdSchema.params>
	}>,
	reply: FastifyReply
) {
	const { organizationId } = request.params
	const user = request.session!.user

	const getBoardsByOrganizationIdUseCase =
		makeGetBoardsByOrganizationIdUseCase()

	const result = await getBoardsByOrganizationIdUseCase.execute(
		organizationId,
		user
	)

	handleEither(
		result,
		error => {
			throw error
		},
		value => reply.status(200).send(value)
	)
}
