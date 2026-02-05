import type { FastifyReply, FastifyRequest } from 'fastify'
import type z from 'zod'
import { handleEither } from '@/shared/errors/either'
import { makeUpdateTaskUseCase } from '../factories/make-update-task-use-case'
import type { updateTaskSchema } from '../schemas/update-task.schema'

export async function updateTaskController(
	request: FastifyRequest<{
		Params: z.infer<typeof updateTaskSchema.params>
		Body: z.infer<typeof updateTaskSchema.body>
	}>,
	reply: FastifyReply
) {
	const { taskId } = request.params
	const user = request.session!.user

	const { description, position, markingColor, columnId, assignedBy } =
		request.body

	const result = await makeUpdateTaskUseCase().execute(
		taskId,
		{
			description,
			position,
			markingColor,
			columnId,
			assignedBy,
		},
		user
	)

	handleEither(
		result,
		error => reply.status(error.statusCode).send(error),
		task => reply.status(200).send(task)
	)
}
