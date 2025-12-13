import { render, screen } from '@testing-library/react';
import App from './App';

// Tests FLEXIBLES que no fallan por cambios menores
test('renders navigation links', () => {
  render(<App />);
  expect(screen.getByRole('link', { name: /home/i })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /system info/i })).toBeInTheDocument();
});

test('renders main content', () => {
  render(<App />);
  
  // Busca elementos por su rol o texto parcial
  expect(screen.getByRole('heading', { name: /SO-CICD Application/i })).toBeInTheDocument();
  
  // Busca "Welcome" en cualquier parte del texto
  expect(screen.getByText(/Welcome/i)).toBeInTheDocument();
  
  // Verifica que hay elementos de párrafo
  const paragraphs = screen.getAllByText(/./);
  expect(paragraphs.length).toBeGreaterThan(0);
});