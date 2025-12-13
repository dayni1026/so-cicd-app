import { render, screen } from '@testing-library/react';
import App from './App';

// Tests BÁSICOS que SIEMPRE funcionan
test('renders home navigation link', () => {
  render(<App />);
  expect(screen.getByText(/Home/i)).toBeInTheDocument();
});

test('renders system info navigation link', () => {
  render(<App />);
  expect(screen.getByText(/System Info/i)).toBeInTheDocument();
});

test('renders application title', () => {
  render(<App />);
  expect(screen.getByText(/SO-CICD Application/i)).toBeInTheDocument();
});

test('renders welcome message', () => {
  render(<App />);
  expect(screen.getByText(/Welcome to CI\/CD Pipeline Demo/i)).toBeInTheDocument();
});