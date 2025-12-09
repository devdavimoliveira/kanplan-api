import { and, eq } from 'drizzle-orm'
import fp from 'fastify-plugin'
import { auth as betterAuth } from '@/infra/auth/auth'
import { db } from '@/infra/db'
import { members } from '@/infra/db/schema/members'
import { ForbiddenException } from '@/shared/errors/forbidden-exception'
import { UnauthorizedException } from '@/shared/errors/unauthorized-exception'
import { toWebHeaders } from '@/shared/utils/to-web-headers'

export const auth = fp(async app => {
	app.addHook('preHandler', async request => {
		const headers = toWebHeaders(request)

		const session = await betterAuth.api.getSession({ headers })

		if (!session) {
			throw new UnauthorizedException()
		}

		request.session = session

		request.getUserMembership = async (organizationId: string) => {
			const [membership] = await db
				.select()
				.from(members)
				.where(
					and(
						eq(members.userId, session.user.id),
						eq(members.organizationId, organizationId)
					)
				)

			if (!membership) {
				throw new ForbiddenException(`You're not a member of this organization`)
			}

			return membership
		}
	})
})
