import z from 'zod'

export const updateTaskSchema = {
	tags: ['tasks'],
	params: z.object({
		taskId: z.string(),
	}),
	body: z.object({
		description: z.string().optional(),
		position: z.number().int().positive().optional(),
		markingColor: z.string().nullish(),
		columnId: z.string().optional(),
		assignedBy: z.string().nullish(),
	}),
}
