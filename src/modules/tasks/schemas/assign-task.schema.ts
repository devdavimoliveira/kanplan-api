import z from 'zod'

export const assignTaskSchema = {
	tags: ['tasks'],
	params: z.object({
		taskId: z.string(),
	}),
	body: z.object({
		assignedBy: z.string().nullable(),
	}),
}
