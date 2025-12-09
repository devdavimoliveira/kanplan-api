import type { AbilityBuilder } from '@casl/ability'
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
		can('manage', 'Task')
	},
	member: (_, { can }) => {
		can('support', 'Task')
	},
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
