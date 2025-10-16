export interface CreateBoardDTO {
	id: string
	name: string
	highlightColor: string
	organizationId: string
	memberId: string
	createdAt?: Date | null
}
