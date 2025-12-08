import {
	AbilityBuilder,
	type CreateAbility,
	createMongoAbility,
	type MongoAbility,
} from '@casl/ability'
import type { Member } from 'better-auth/plugins'
import z from 'zod'
import { ForbiddenException } from '@/shared/errors/forbidden-exception'
import { permissions } from './permissions'
import type { Role } from './role'
import { boardSubject } from './subjects/board-subject'
import { organizationSubject } from './subjects/organization-subject'
import { taskSubject } from './subjects/task-subject'

const appAbilities = z.union([
	organizationSubject,
	boardSubject,
	taskSubject,
	z.tuple([z.literal('manage'), z.literal('all')]),
])

type AppAbilities = z.infer<typeof appAbilities>

export type AppAbility = MongoAbility<AppAbilities>
export const createAppAbility = createMongoAbility as CreateAbility<AppAbility>

export function defineAbilityFor(member: Member) {
	const builder = new AbilityBuilder(createAppAbility)

	if (typeof permissions[member.role as Role] !== 'function') {
		throw new ForbiddenException()
	}

	permissions[member.role as Role](member, builder)

	const ability = builder.build()

	return ability
}
