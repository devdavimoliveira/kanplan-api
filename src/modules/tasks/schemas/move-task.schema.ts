import z from 'zod'

export const moveTaskSchema = {
	tags: ['tasks'],
	body: z.object({
		taskId: z.string().nonempty(),
		targetColumnId: z.string().nonempty(),
		aboveTaskId: z.string().nullable().default(null),
		belowTaskId: z.string().nullable().default(null),
	}),
}
