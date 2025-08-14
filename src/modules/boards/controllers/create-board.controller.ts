import crypto from 'node:crypto'
import type { FastifyReply, FastifyRequest } from 'fastify'
import z from 'zod'
import { makeCreateBoardUseCase } from '../factories/make-create-board-use-case'

export async function createBoardController(
	request: FastifyRequest,
	reply: FastifyReply
) {
	const createBoardBodySchema = z.object({
		name: z.string(),
		organizationId: z.string(),
	})

	const { name, organizationId } = createBoardBodySchema.parse(request.body)

	try {
		const createBoardUseCase = makeCreateBoardUseCase()

		const id = crypto.randomUUID()

		const board = await createBoardUseCase.execute({
			id,
			name,
			organizationId,
		})

		reply.status(201).send(board)
	} catch {
		throw new Error('Erro ao criar quadro')
	}
}
