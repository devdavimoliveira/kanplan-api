import z from 'zod'

export const createTaskSchema = {
	tags: ['tasks'],
	body: z.object({
		description: z.string().nonempty(),
		position: z.number().int().positive(),
		markingColor: z.string().optional(),
		columnId: z.string().nonempty(),
		createdBy: z.string().nonempty(),
	}),
}
