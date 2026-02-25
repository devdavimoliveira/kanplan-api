export type Task = {
	id: string
	description: string
	position: string | number
	markingColor: string | null
	columnId: string
	createdAt: Date | null
	createdBy: string
	assignedBy: string | null
}

export type TaskWithUserRelations = Task & {
	assignedUser: { id: string; name: string; image: string | null } | null
	createdUser: { id: string; name: string; image: string | null }
}
