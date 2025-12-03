import z from 'zod'

export const createBoardSchema = {
	tags: ['boards'],
	body: z.object({
		name: z.string().nonempty(),
		highlightColor: z.string().nonempty(),
		organizationId: z.string().nonempty(),
		memberId: z.string().nonempty(),
	}),
	response: {
		201: z.object({
			id: z.string(),
			name: z.string(),
			highlightColor: z.string(),
			organizationId: z.string(),
			createdAt: z.date(),
		}),
	},
}
