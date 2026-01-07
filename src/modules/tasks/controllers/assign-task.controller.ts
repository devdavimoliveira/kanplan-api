import type { FastifyReply, FastifyRequest } from 'fastify'
import type z from 'zod'
import { handleEither } from '@/shared/errors/either'
import { makeAssignTaskUseCase } from '../factories/make-assign-task-use-case'
import type { assignTaskSchema } from '../schemas/assign-task.schema'

export async function assignTaskController(
	request: FastifyRequest<{
		Params: z.infer<typeof assignTaskSchema.params>
		Body: z.infer<typeof assignTaskSchema.body>
	}>,
	reply: FastifyReply
) {
	const { taskId } = request.params
	const user = request.session!.user

	const { assignedBy } = request.body

	const result = await makeAssignTaskUseCase().execute(taskId, assignedBy, user)

	handleEither(
		result,
		error => reply.status(error.statusCode).send(error),
		task => reply.status(200).send(task)
	)
}
