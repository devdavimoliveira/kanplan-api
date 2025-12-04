import type { FastifyReply, FastifyRequest } from 'fastify'
import { auth } from '@/infra/auth/auth'
import { normalizeRequest } from '@/shared/utils/normalize-request'

export async function authenticate(
	request: FastifyRequest,
	reply: FastifyReply
) {
	try {
		const req = normalizeRequest({
			url: request.url,
			method: request.method,
			headers: request.headers,
			body: request.body,
		})

		const response = await auth.handler(req)

		reply.status(response.status)
		response.headers.forEach((value, key) => reply.header(key, value))
		reply.send(response.body ? await response.text() : null)
	} catch {
		reply.status(500).send({
			error: 'Internal authentication error',
			code: 'AUTH_FAILURE',
		})
	}
}
