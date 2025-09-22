export interface MoveTaskDTO {
	taskId: string
	newColumnId: string
	beforeTaskId: string | null
	afterTaskId: string | null
}
