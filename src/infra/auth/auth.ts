import { render } from '@react-email/render'
import { betterAuth } from 'better-auth'
import { drizzleAdapter } from 'better-auth/adapters/drizzle'
import { organization } from 'better-auth/plugins'
import { db } from '@/infra/db'
import { schema } from '@/infra/db/schema'
import { env } from '@/infra/env'
import { resend } from '../email/resend'
import { InvitationEmail } from '../email/templates/invitation-email'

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
		'https://kanplan-app.vercel.app',
	],
	advanced: {
		defaultCookieAttributes: {
			secure: true,
			sameSite: 'none',
			partitioned: true,
		},
	},
	plugins: [
		organization({
			async sendInvitationEmail(data) {
				const inviteLink = `${env.APP_URL}/invite/${data.id}?orgSlug=${data.organization.slug}`

				const html = await render(
					InvitationEmail({
						inviter: {
							name: data.inviter.user.name,
							email: data.inviter.user.email,
						},
						organization: data.organization,
						inviteLink,
					})
				)

				await resend.emails.send({
					from: 'delivered@resend.dev', // TODO: change email domain
					to: data.email,
					subject: `${data.inviter.user.name} convidou você para juntar-se à ${data.organization.name}`,
					html,
				})
			},
		}),
	],
	socialProviders: {
		google: {
			clientId: env.GOOGLE_CLIENT_ID,
			clientSecret: env.GOOGLE_CLIENT_SECRET,
			accessType: 'offline',
			prompt: 'select_account consent',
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
