import { sql } from 'drizzle-orm'
import type { FastifyReply, FastifyRequest } from 'fastify'
import z from 'zod'
import { db } from '@/infra/db'
import { validateWithSchema } from '@/shared/utils/validate-with-schema'
import type { GetBoardWithDetailsByIdDTO } from '../dto/get-board-with-details-by-id.dto'

export async function getBoardWithDetailsByIdController(
	request: FastifyRequest,
	reply: FastifyReply
) {
	const createBoardParamsSchema = z.object({
		boardId: z.string().nonempty('Id do quadro é obrigatório'),
	})

	const validation = validateWithSchema(createBoardParamsSchema, request.params)

	if (validation.isLeft()) {
		return reply
			.status(validation.value.statusCode)
			.send(validation.value.getErrors())
	}

	const { boardId } = validation.value

	const result = await db.execute<GetBoardWithDetailsByIdDTO>(sql`
      SELECT 
      b.id,
      b.name,
      b.highlight_color as "highlightColor",
      COALESCE(
        json_agg(
            json_build_object(
                'id', c.id,
                'title', c.title,
                'position', c.position,
                'tasks', COALESCE(t.tasks, '[]'::json)
            )
        ) FILTER (WHERE c.id IS NOT NULL),
        '[]'::json
      ) AS columns
      FROM boards b
      LEFT JOIN columns c
        ON b.id = c.board_id
      LEFT JOIN LATERAL (
        SELECT json_agg(
                json_build_object(
                    'id', t.id,
                    'description', t.description,
                    'position', t.position
                )
            ) AS tasks
        FROM tasks t
        WHERE t.column_id = c.id
      ) t ON true
      WHERE b.id = ${boardId}
      GROUP BY b.id, b.name;
    `)

	const [board] = result.rows

	if (!result.rows.length) {
		return reply.status(404).send()
	}

	return reply.status(200).send(board)
}
