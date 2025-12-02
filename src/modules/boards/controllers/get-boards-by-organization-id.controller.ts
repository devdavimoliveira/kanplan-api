import type { FastifyReply, FastifyRequest } from 'fastify'
import type z from 'zod'
import type { getBoardsByOrganizationIdSchema } from '@/app/routes/boards/schemas'
import { handleEither } from '@/shared/errors/either'
import { makeGetBoardsByOrganizationIdUseCase } from '../factories/make-get-boards-by-organization-id-use-case'

export async function getBoardsByOrganizationIdController(
	request: FastifyRequest<{
		Params: z.infer<typeof getBoardsByOrganizationIdSchema.params>
	}>,
	reply: FastifyReply
) {
	const { organizationId } = request.params

	const getBoardsByOrganizationIdUseCase =
		makeGetBoardsByOrganizationIdUseCase()

	const result = await getBoardsByOrganizationIdUseCase.execute(organizationId)

	handleEither(
		result,
		error => {
			throw error
		},
		value => reply.status(200).send(value)
	)
}
