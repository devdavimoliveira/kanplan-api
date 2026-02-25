import type { FastifyReply, FastifyRequest } from 'fastify'
import type z from 'zod'
import { handleEither } from '@/shared/errors/either'
import { makeMoveTaskUseCase } from '../factories/make-move-task-use-case'
import type { moveTaskSchema } from '../schemas/move-task.schema'

export async function moveTaskController(
	request: FastifyRequest<{
		Body: z.infer<typeof moveTaskSchema.body>
	}>,
	reply: FastifyReply
) {
	const { taskId, targetColumnId, aboveTaskId, belowTaskId } = request.body
	const user = request.session!.user

	const result = await makeMoveTaskUseCase().execute(
		{
			taskId,
			targetColumnId,
			aboveTaskId,
			belowTaskId,
		},
		user
	)

	handleEither(
		result,
		error => reply.status(error.statusCode).send(error),
		() => reply.status(200).send()
	)
}
