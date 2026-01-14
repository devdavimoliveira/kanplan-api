import z from 'zod'

export const getBoardWithDetailsByIdSchema = {
	tags: ['boards'],
	params: z.object({
		boardId: z.string().nonempty(),
	}),
	response: {
		200: z.object({
			id: z.string(),
			name: z.string(),
			highlightColor: z.string(),
			columns: z.array(
				z.object({
					id: z.string(),
					title: z.string(),
					position: z.number(),
					tasks: z.array(
						z.object({
							id: z.string(),
							description: z.string(),
							position: z.number(),
							markingColor: z.string().nullable(),
							createdBy: z.string(),
							assignedBy: z.string().nullable(),
							assignedUser: z
								.object({
									id: z.string(),
									name: z.string(),
									image: z.string().nullable(),
								})
								.nullable(),
							createdUser: z
								.object({
									id: z.string(),
									name: z.string(),
									image: z.string().nullable(),
								})
								.nullable(),
						})
					),
				})
			),
		}),
	},
}
