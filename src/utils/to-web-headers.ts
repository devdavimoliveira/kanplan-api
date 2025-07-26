import type { FastifyRequest } from 'fastify'

export function toWebHeaders(request: FastifyRequest): Headers {
	const headers = new Headers()

	for (const [key, value] of Object.entries(request.headers)) {
		if (Array.isArray(value)) {
			for (const v of value) {
				headers.append(key, v)
			}
		} else if (value !== undefined) {
			headers.set(key, String(value))
		}
	}

	return headers
}
