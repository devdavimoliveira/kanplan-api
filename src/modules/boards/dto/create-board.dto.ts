export interface CreateBoardDTO {
	id: string
	name: string
	highlightColor: string
	organizationId: string
	createdAt?: Date | null
}
