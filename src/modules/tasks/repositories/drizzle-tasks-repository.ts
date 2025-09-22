import { DrizzleQueryError, sql } from 'drizzle-orm'
import { DatabaseError } from 'pg'
import { db } from '@/infra/db'
import { tasks } from '@/infra/db/schema/tasks'
import { ConflictException } from '@/shared/errors/conflict-exception'
import { type Either, left, right } from '@/shared/errors/either'
import type { HttpException } from '@/shared/errors/http-exception'
import { InternalDatabaseErrorException } from '@/shared/errors/internal-database-error-exception'
import type { CreateTaskDTO } from '../dto/create-task.dto'
import type { MoveTaskDTO } from '../dto/move-task.dto'
import type { Task } from '../entities/task.entity'
import type { TasksRepository } from './tasks-repository'

export class DrizzleTasksRepository implements TasksRepository {
	async create(data: CreateTaskDTO): Promise<Either<HttpException, Task>> {
		try {
			const [result] = await db
				.insert(tasks)
				.values({ ...data, position: data.position.toString() })
				.returning()

			return right(result)
		} catch (error) {
			if (error instanceof DrizzleQueryError) {
				if (error.cause instanceof DatabaseError) {
					if (error.cause.code === '23505') {
						return left(new ConflictException(error.cause.message))
					}
				}
			}

			return left(new InternalDatabaseErrorException())
		}
	}

	async moveTask(data: MoveTaskDTO): Promise<Either<HttpException, null>> {
		const { taskId, newColumnId, beforeTaskId, afterTaskId } = data

		try {
			await db.execute(sql`
				CREATE OR REPLACE FUNCTION move_task(
					p_task_id TEXT,
					p_new_column_id TEXT,
					p_task_before_id TEXT DEFAULT NULL,
					p_task_after_id TEXT DEFAULT NULL
				) RETURNS VOID AS $$
				DECLARE
					v_position_before NUMERIC;
					v_position_after NUMERIC;
					v_new_position NUMERIC;
					v_task_exists BOOLEAN;
					v_gap NUMERIC;
				BEGIN
				-- Verifica se a tarefa a ser movida existe.
				SELECT EXISTS(SELECT 1 FROM tasks WHERE id = p_task_id) INTO v_task_exists;
				IF NOT v_task_exists THEN
						RAISE EXCEPTION 'Task com ID % não encontrada.', p_task_id;
				END IF;

				-- 1. Obtém as posições das tarefas vizinhas
				IF p_task_before_id IS NOT NULL THEN
						SELECT position INTO v_position_before FROM tasks WHERE id = p_task_before_id;
				END IF;

				IF p_task_after_id IS NOT NULL THEN
						SELECT position INTO v_position_after FROM tasks WHERE id = p_task_after_id;
				END IF;
		
				-- 2. Calcula a nova posição decimal
				IF v_position_before IS NOT NULL AND v_position_after IS NOT NULL THEN
					-- Caso: entre duas tarefas (calcula a média)
					v_new_position := (v_position_before + v_position_after) / 2;
					v_gap := v_position_after - v_position_before;
				ELSIF v_position_before IS NOT NULL THEN
					-- Caso: no final da lista (adiciona uma margem)
					v_new_position := v_position_before + 10;
					v_gap := 10;
				ELSIF v_position_after IS NOT NULL THEN
					-- Caso: no início da lista (subtrai uma margem)
					v_new_position := v_position_after - 10;
					v_gap := 10;
				ELSE
					-- Caso: lista vazia (define a primeira posição)
					v_new_position := 10;
					v_gap := 10;
				END IF;

				-- 3. Atualiza a tarefa com a nova coluna e posição
				UPDATE tasks
				SET
					column_id = p_new_column_id,
					position = v_new_position
				WHERE id = p_task_id;

				-- 4. Reindex automático se gap muito pequeno
				IF v_gap IS NOT NULL AND v_gap < 0.01 THEN
					WITH reordered AS (
						SELECT id,
						ROW_NUMBER() OVER (PARTITION BY column_id ORDER BY position) * 10 AS new_position
						FROM tasks
						WHERE column_id = p_new_column_id
					)
					UPDATE tasks t
					SET position = r.new_position
					FROM reordered r
					WHERE t.id = r.id;
					END IF;
				END;
				$$ LANGUAGE plpgsql;
			`)

			await db.execute(sql`
				SELECT move_task(${taskId}, ${newColumnId}, ${beforeTaskId}, ${afterTaskId});	
			`)

			return right(null)
		} catch {
			return left(new InternalDatabaseErrorException())
		}
	}
}
