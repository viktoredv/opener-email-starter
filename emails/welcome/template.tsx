import { Body, Container, Head, Html, Preview, Text } from '@react-email/components'

interface Props {
  name?: string
}

export default function WelcomeEmail({ name = 'there' }: Props) {
  return (
    <Html>
      <Head />
      <Preview>Welcome, {name}.</Preview>
      <Body style={body}>
        <Container style={container}>
          <Text style={heading}>Welcome, {name}.</Text>
          <Text style={copy}>You're all set. We'll be in touch.</Text>
        </Container>
      </Body>
    </Html>
  )
}

const body: React.CSSProperties = {
  backgroundColor: '#F8F7F5',
  fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
  padding: '40px 0',
}

const container: React.CSSProperties = {
  backgroundColor: '#ffffff',
  maxWidth: '560px',
  margin: '0 auto',
  padding: '40px',
  borderRadius: '2px',
}

const heading: React.CSSProperties = {
  fontSize: '28px',
  fontWeight: '400',
  letterSpacing: '-0.03em',
  color: '#0D0D0D',
  margin: '0 0 16px',
}

const copy: React.CSSProperties = {
  fontSize: '15px',
  color: '#555555',
  lineHeight: '1.7',
  margin: 0,
}
