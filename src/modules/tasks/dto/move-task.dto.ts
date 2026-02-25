export interface MoveTaskDTO {
	taskId: string
	targetColumnId: string
	aboveTaskId: string | null
	belowTaskId: string | null
}
