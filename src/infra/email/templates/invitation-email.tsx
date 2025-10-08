import { env } from '@/infra/env'
import { Html, Head, Text, Tailwind, Body, pixelBasedPreset, Preview, Button, Container, Section, Img, Heading, Link, Font } from '@react-email/components'
import { Organization } from 'better-auth/plugins'

interface InvitationEmailProps {
  inviter: {
    name: string
    email: string
  }
  organization: Organization
  inviteLink: string
}

export function InvitationEmail({ inviter, organization, inviteLink }: InvitationEmailProps) {
  return (
    <Html>
      <Head>
        <Font 
          fontFamily="Inter"
          fallbackFontFamily="Arial"
          webFont={{
            url: "https://fonts.googleapis.com/css2?family=Inter:ital,opsz@0,14..32;1,14..32&display=swap",
            format: "woff2",
          }}
          fontWeight={400}
          fontStyle="normal"
        />
      </Head>
      <Tailwind
        config={{
          presets: [pixelBasedPreset]
        }}
      >
        <Body className="mx-auto my-auto bg-zinc-950 px-2">
          <Preview>Você foi convidado por {inviter.name} para entrar na {organization.name}.</Preview>
          <Container className="mx-auto my-[40px] max-w-[465px] p-[20px]">
            <Section className="mt-[32px]">
              <Img
                src={`${env.APP_URL}/favicon.ico`}
                width="40"
                height="37"
                alt="Kanplan Logo"
                className="mx-auto my-0"
              />
            </Section>
            <Heading className="mx-0 my-[30px] p-0 text-center font-normal text-[24px] text-zinc-50">
              Junte-se à <strong>{organization.name}</strong> no <strong>Kanplan</strong>
            </Heading>
            <Text className="text-[14px] text-zinc-50 leading-[24px]">
              Olá,
            </Text>
            <Text className="text-[14px] text-zinc-50 leading-[24px]">
              <strong>{inviter.name}</strong> (
              <Link
                href={`mailto:${inviter.email}`}
                className="text-cyan-600 no-underline"
              >
                {inviter.email}
              </Link>
              ) convidou você para entrar na equipe da <strong>{organization.name}</strong> no{' '}
              <strong>Kanplan</strong>.
            </Text>
            <Section className="mt-[32px] mb-[32px] text-center">
              <Button
                className="rounded-lg bg-cyan-600 px-5 py-3 text-center font-semibold text-[12px] text-zinc-50 no-underline"
                href={inviteLink}
              >
                Aceitar convite
              </Button>
            </Section>
            <Text className="text-[14px] text-zinc-50 leading-[24px]">
              ou copie e cole essa URL no seu navegador:{' '}
              <Link href={inviteLink} className="text-cyan-600 no-underline">
                {inviteLink}
              </Link>
            </Text>
          </Container>
        </Body>
      </Tailwind>
    </Html>
  )
}
