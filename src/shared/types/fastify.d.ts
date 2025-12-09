import type { Session, User } from 'better-auth'
import type { Member } from 'better-auth/plugins'

declare module 'fastify' {
	interface FastifyRequest {
		session: {
			session: Session & { activeOrganizationId?: string | null }
			user: User
		} | null
		getUserMembership: (organizationId: string) => Promise<Member>
	}
}
