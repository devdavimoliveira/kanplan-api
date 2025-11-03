export interface CreateTaskDTO {
	id: string
	description: string
	position: number
	markingColor?: string | null
	columnId: string
	createdAt?: Date | null
}
