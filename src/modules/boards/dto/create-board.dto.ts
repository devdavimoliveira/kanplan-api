export interface CreateBoardDTO {
	id: string
	name: string
	organizationId: string
	createdAt?: Date | null
}
