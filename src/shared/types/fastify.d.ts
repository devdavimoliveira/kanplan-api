import type { Session, User } from 'better-auth'

declare module 'fastify' {
	interface FastifyRequest {
		session: { session: Session; user: User } | null
	}
}
