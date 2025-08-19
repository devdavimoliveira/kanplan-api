import type z from 'zod'
import { HttpException } from './http-exception'

export class ZodValidationException extends HttpException {
	public issues: z.ZodError['issues']

	constructor(error: z.ZodError) {
		super('Validation Exception', 422)
		this.issues = error.issues
	}

	getErrors(): Record<string, string[]> {
		const formatted: Record<string, string[]> = {}

		this.issues.forEach(issue => {
			const path = issue.path.join('.') || 'root'

			if (!formatted[path]) formatted[path] = []

			formatted[path].push(issue.message)
		})

		return formatted
	}
}
