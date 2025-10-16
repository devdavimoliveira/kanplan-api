import { accounts } from './accounts'
import { boards } from './boards'
import { columns } from './columns'
import { invitations } from './invitations'
import { members } from './members'
import { membersToBoards } from './members-to-boards'
import { organizations } from './organizations'
import { sessions } from './sessions'
import { tasks } from './tasks'
import { users } from './users'
import { verifications } from './verifications'

export const schema = {
	users,
	accounts,
	sessions,
	verifications,
	organizations,
	members,
	invitations,
	boards,
	columns,
	tasks,
	membersToBoards,
}
