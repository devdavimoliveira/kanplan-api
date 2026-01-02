import type { AbilityBuilder } from '@casl/ability'
import { and, eq } from 'drizzle-orm'
import { db } from '../db'
import { members } from '../db/schema/members'
import { type AppAbility, defineAbilityFor } from './ability'
import type { Role } from './role'
import { type User, userSchema } from './schemas/user'

type PermissionsByRole = (
	user: User,
	builder: AbilityBuilder<AppAbility>
) => void

export const permissions: Record<Role, PermissionsByRole> = {
	owner: (_, { can }) => {
		can('manage', 'all')
	},
	admin: (_, { can }) => {
		can('manage', 'Board')
		can('manage', 'Column')
		can('manage', 'Task')
		can('manage', 'Invitation')
	},
	member: (_, { can }) => {
		can('support', 'Task')
	},
}

export async function getUserMembership({
	userId,
	organizationId,
}: {
	userId: string
	organizationId: string
}) {
	const [membership] = await db
		.select()
		.from(members)
		.where(
			and(
				eq(members.userId, userId),
				eq(members.organizationId, organizationId)
			)
		)

	if (!membership) {
		return null
	}

	return membership
}

export function getUserPermissions({
	userId,
	role,
}: {
	userId: string
	role: string
}) {
	const authUser = userSchema.parse({
		id: userId,
		role,
	})

	const ability = defineAbilityFor(authUser)

	return ability
}
