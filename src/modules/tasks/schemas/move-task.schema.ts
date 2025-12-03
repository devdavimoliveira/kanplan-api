import z from 'zod'

export const moveTaskSchema = {
	tags: ['tasks'],
	body: z.object({
		taskId: z.string().nonempty(),
		newColumnId: z.string().nonempty(),
		beforeTaskId: z.string().nullable().default(null),
		afterTaskId: z.string().nullable().default(null),
	}),
}
