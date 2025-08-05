import { betterAuth } from 'better-auth'
import { drizzleAdapter } from 'better-auth/adapters/drizzle'
import { organization } from 'better-auth/plugins'
import { db } from '@/db'
import { schema } from '@/db/schema'
import { env } from '@/env'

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
	socialProviders: {
		google: {
			clientId: env.GOOGLE_CLIENT_ID,
			clientSecret: env.GOOGLE_CLIENT_SECRET,
			accessType: 'offline',
			prompt: 'select_account+consent',
		},
		github: {
			clientId: env.GITHUB_CLIENT_ID,
			clientSecret: env.GITHUB_CLIENT_SECRET,
		},
	},
	session: {
		cookieCache: {
			enabled: true,
			maxAge: 60 * 60, // 1 hour
		},
	},
})
