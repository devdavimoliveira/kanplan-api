import type { FastifyReply, FastifyRequest } from 'fastify'
import type { Permissions } from '@/infra/auth/permissions'
import { checkPermissions } from '@/infra/auth/permissions'
import { toWebHeaders } from '@/shared/utils/to-web-headers'

export async function permissionMiddleware(
	request: FastifyRequest,
	reply: FastifyReply,
	permissions: Permissions
) {
	const headers = toWebHeaders(request)

	const { error, success } = await checkPermissions({
		headers,
		permissions,
	})

	if (error) {
		return reply.status(500).send({
			message: 'Internal server error',
		})
	}

	if (!success) {
		return reply.status(403).send({
			message: 'Permission denied',
		})
	}
}
