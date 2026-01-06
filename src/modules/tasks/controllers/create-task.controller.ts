import type { FastifyReply, FastifyRequest } from 'fastify'
import type z from 'zod'
import { handleEither } from '@/shared/errors/either'
import { makeCreateTaskUseCase } from '../factories/make-create-task-use-case'
import type { createTaskSchema } from '../schemas/create-task.schema'

export async function createTaskController(
	request: FastifyRequest<{
		Body: z.infer<typeof createTaskSchema.body>
	}>,
	reply: FastifyReply
) {
	const { description, position, markingColor, columnId, createdBy } =
		request.body
	const user = request.session!.user

	const id = crypto.randomUUID()

	const createTaskUseCase = makeCreateTaskUseCase()

	const result = await createTaskUseCase.execute(
		{
			id,
			description,
			position,
			markingColor,
			columnId,
			createdBy,
		},
		user
	)

	handleEither(
		result,
		error => reply.status(error.statusCode).send(error),
		value => reply.status(201).send(value)
	)
}
