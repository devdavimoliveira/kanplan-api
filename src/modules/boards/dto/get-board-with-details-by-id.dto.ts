import type { Column } from '@/modules/columns/entities/column.entity'
import type { TaskWithUserRelations } from '@/modules/tasks/entities/task.entity'
import type { Board } from '../entities/board.entity'

export type GetBoardWithDetailsByIdDTO = Board & {
	columns: Array<Column & { tasks: TaskWithUserRelations[] }>
}
