import type { AbilityBuilder } from '@casl/ability'
import type { Member } from 'better-auth/plugins'
import type { AppAbility } from './ability'
import type { Role } from './role'

type PermissionsByRole = (
	member: Member,
	builder: AbilityBuilder<AppAbility>
) => void

export const permissions: Record<Role, PermissionsByRole> = {
	OWNER: (_, { can }) => {
		can('manage', 'all')
	},
	ADMIN: (_, { can }) => {
		can('manage', 'Board')
		can('manage', 'Task')
	},
	MEMBER: (_, { can }) => {
		can('support', 'Task')
	},
}
