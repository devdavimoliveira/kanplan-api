import z from 'zod'

export const getBoardsByOrganizationIdSchema = {
	tags: ['boards'],
	params: z.object({
		organizationId: z.string().nonempty(),
	}),
	response: {
		200: z.array(
			z.object({
				id: z.string(),
				name: z.string(),
				highlightColor: z.string(),
				organizationId: z.string(),
				createdAt: z.date(),
			})
		),
	},
}
