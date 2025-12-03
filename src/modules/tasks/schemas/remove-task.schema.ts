import z from 'zod'

export const removeTaskSchema = {
	tags: ['tasks'],
	params: z.object({
		taskId: z.string().nonempty(),
	}),
}
