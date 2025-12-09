import type { AbilityBuilder } from '@casl/ability'
import type { Member } from 'better-auth/plugins'
import type { AppAbility } from './ability'
import type { Role } from './role'

type PermissionsByRole = (
	member: Member,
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
