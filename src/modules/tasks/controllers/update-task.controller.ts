import type { FastifyReply, FastifyRequest } from 'fastify'
import z from 'zod'
import { handleEither } from '@/shared/errors/either'
import { validateWithSchema } from '@/shared/utils/validate-with-schema'
import { makeUpdateTaskUseCase } from '../factories/make-update-task-use-case'

export async function updateTaskController(
	request: FastifyRequest,
	reply: FastifyReply
) {
	const updateTaskParamsSchema = z.object({
		taskId: z.uuid(),
	})

	const paramsValidation = validateWithSchema(
		updateTaskParamsSchema,
		request.params
	)

	if (paramsValidation.isLeft()) {
		return reply
			.status(paramsValidation.value.statusCode)
			.send(paramsValidation.value.getErrors())
	}

	const updateTaskBodySchema = z.object({
		description: z.string().optional(),
		position: z
			.number()
			.int()
			.positive('Posição da tarefa tem que ser positivo')
			.optional(),
		markingColor: z.string().optional(),
		columnId: z.string().optional(),
	})

	const bodyValidation = validateWithSchema(updateTaskBodySchema, request.body)

	if (bodyValidation.isLeft()) {
		return reply
			.status(bodyValidation.value.statusCode)
			.send(bodyValidation.value.getErrors())
	}

	const { taskId } = paramsValidation.value

	const { description, position, markingColor, columnId } = bodyValidation.value

	const result = await makeUpdateTaskUseCase().execute(taskId, {
		description,
		position,
		markingColor,
		columnId,
	})

	handleEither(
		result,
		error => reply.status(error.statusCode).send(error),
		task => reply.status(200).send(task)
	)
}
