import type { CreateTaskDTO } from './create-task.dto'

export interface UpdateTaskDTO
	extends Omit<Partial<CreateTaskDTO>, 'id' | 'createdAt'> {}
