import type { FastifyReply, FastifyRequest } from 'fastify'
import { auth } from '@/infra/auth/auth'
import { toWebHeaders } from '@/shared/utils/to-web-headers'

export async function authMiddleware(
	request: FastifyRequest,
	reply: FastifyReply
) {
	const headers = toWebHeaders(request)

	const session = await auth.api.getSession({ headers })

	if (!session) {
		return reply.status(401).send({ message: 'Unauthorized' })
	}

	request.session = session
}
