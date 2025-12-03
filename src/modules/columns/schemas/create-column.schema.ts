import z from 'zod'

export const createColumnSchema = {
	tags: ['columns'],
	body: z.object({
		title: z.string().nonempty(),
		position: z.number().int().positive(),
		boardId: z.string().nonempty(),
	}),
	response: {
		201: z.object({
			id: z.string(),
			title: z.string(),
			position: z.coerce.number(),
			boardId: z.string(),
			createdAt: z.date(),
		}),
	},
}
