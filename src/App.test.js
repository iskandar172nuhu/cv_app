import { render, screen, within } from '@testing-library/react';
import App from './App';

describe('CV Application', () => {
  test('renders the professional name', () => {
    render(<App />);

    expect(
      screen.getByRole('heading', {
        level: 1,
        name: /iskandar nuhu/i,
      })
    ).toBeInTheDocument();
  });

  test('renders the professional title', () => {
    render(<App />);

    expect(
      screen.getByRole('heading', {
        level: 2,
        name: /devops engineer/i,
      })
    ).toBeInTheDocument();
  });

  test('renders the availability status', () => {
    render(<App />);

    expect(
      screen.getByText(/available for opportunities/i)
    ).toBeInTheDocument();
  });

  test('renders the main navigation links', () => {
    render(<App />);

    const navigation = within(screen.getByRole('navigation'));

    expect(
      navigation.getByRole('link', { name: /^skills$/i })
    ).toHaveAttribute('href', '#skills');

    expect(
      navigation.getByRole('link', { name: /^experience$/i })
    ).toHaveAttribute('href', '#experience');

    expect(
      navigation.getByRole('link', { name: /^certifications$/i })
    ).toHaveAttribute('href', '#certifications');
  });

  test('renders the correct recruitment contact link', () => {
    render(<App />);

    const navigation = within(screen.getByRole('navigation'));

    expect(
      navigation.getByRole('link', { name: /hire me/i })
    ).toHaveAttribute(
      'href',
      'mailto:nuhu.iskandar1@gmail.com'
    );
  });
});