import type z from 'zod'
import { type Either, left, right } from '../errors/either'
import { ZodValidationException } from '../errors/zod-validation-exception'

export function validateWithSchema<T>(
	schema: z.ZodSchema<T>,
	data: unknown
): Either<ZodValidationException, T> {
	const parsed = schema.safeParse(data)

	if (!parsed.success) {
		return left(new ZodValidationException(parsed.error))
	}

	return right(parsed.data)
}
