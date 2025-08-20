export interface CreateTaskDTO {
	id: string
	description: string
	position: number
	columnId: string
	createdAt?: Date | null
}
