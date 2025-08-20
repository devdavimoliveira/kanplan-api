export interface CreateColumnDTO {
	id: string
	title: string
	position: number
	boardId: string
	createdAt?: Date | null
}
