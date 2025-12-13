import { render, screen } from '@testing-library/react';
import App from './App';

// Tests SIN BrowserRouter porque App ya lo tiene
test('renders home link', () => {
  render(<App />);
  expect(screen.getByText(/Home/i)).toBeInTheDocument();
});

test('renders system info link', () => {
  render(<App />);
  expect(screen.getByText(/System Info/i)).toBeInTheDocument();
});

test('renders app title', () => {
  render(<App />);
  expect(screen.getByText(/SO-CICD Application/i)).toBeInTheDocument();
});