import WelcomeEmail from './template'

export const welcome = {
  subject: 'Welcome.',
  render: (props: Record<string, unknown>) => WelcomeEmail(props as { name?: string }),
}
