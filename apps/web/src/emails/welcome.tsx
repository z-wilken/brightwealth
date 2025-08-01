
import { Html, Head, Preview, Body, Container, Heading, Text, Button } from '@react-email/components';

interface WelcomeEmailProps {
  email: string;
}

const WelcomeEmail = ({ email }: WelcomeEmailProps) => (
  <Html>
    <Head />
    <Preview>Welcome to BrightWealth!</Preview>
    <Body style={main}>
      <Container style={container}>
        <Heading style={heading}>Welcome to BrightWealth!</Heading>
        <Text style={paragraph}>Hi {email},</Text>
        <Text style={paragraph}>
          Thank you for joining the BrightWealth community. We're excited to have you on board!
        </Text>
        <Button style={button} href="https://brightwealth.com">
          Explore BrightWealth
        </Button>
      </Container>
    </Body>
  </Html>
);

export default WelcomeEmail;

const main = {
  backgroundColor: '#ffffff',
};

const container = {
  margin: '0 auto',
  padding: '20px 0 48px',
  width: '580px',
};

const heading = {
  fontSize: '32px',
  lineHeight: '1.3',
  fontWeight: '700',
  color: '#484848',
};

const paragraph = {
  fontSize: '18px',
  lineHeight: '1.4',
  color: '#484848',
};

const button = {
  backgroundColor: '#A7C957',
  borderRadius: '3px',
  color: '#fff',
  fontSize: '18px',
  textDecoration: 'none',
  textAlign: 'center' as const,
  display: 'block',
  width: '100%',
  padding: '12px',
};
