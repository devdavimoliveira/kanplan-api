import { betterAuth } from 'better-auth'
import { drizzleAdapter } from 'better-auth/adapters/drizzle'
import { organization } from 'better-auth/plugins'
import { db } from '@/db'
import { schema } from '@/db/schema'

export const auth = betterAuth({
	basePath: '/auth',
	database: drizzleAdapter(db, {
		provider: 'pg',
		usePlural: true,
		schema,
	}),
	emailAndPassword: {
		enabled: true,
	},
	trustedOrigins: [
		'http://localhost:3000',
		'http://localhost:5173',
		'http://localhost:4173',
	],
	plugins: [
		organization({
			teams: {
				enabled: true,
				allowRemovingAllTeams: false,
			},
		}),
	],
})
