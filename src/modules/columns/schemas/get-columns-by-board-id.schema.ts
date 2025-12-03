import z from 'zod'

export const getColumnsByBoardIdSchema = {
	tags: ['columns'],
	params: z.object({
		boardId: z.string().nonempty(),
	}),
	response: {
		200: z.array(
			z.object({
				id: z.string(),
				title: z.string(),
				position: z.coerce.number(),
				boardId: z.string(),
				createdAt: z.date(),
			})
		),
	},
}
