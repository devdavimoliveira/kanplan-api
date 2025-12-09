import type { Member } from 'better-auth/plugins'

declare module 'fastify' {
	interface FastifyRequest {
		session: { session: Session; user: User } | null
		getUserMembership: (organizationId: string) => Promise<Member>
	}
}
