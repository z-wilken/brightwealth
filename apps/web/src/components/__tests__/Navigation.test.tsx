
import { render, screen } from '@testing-library/react';
import Navigation from '../components/Navigation';

describe('Navigation', () => {
  it('renders the navigation links', () => {
    render(<Navigation />);

    expect(screen.getByText('Home')).toBeInTheDocument();
    expect(screen.getByText('Stories')).toBeInTheDocument();
    expect(screen.getByText('About')).toBeInTheDocument();
    expect(screen.getByText('Community')).toBeInTheDocument();
    expect(screen.getByText('Contact')).toBeInTheDocument();
  });

  it('renders the login button when logged out', () => {
    render(<Navigation />);

    expect(screen.getByText('Login')).toBeInTheDocument();
  });
});
