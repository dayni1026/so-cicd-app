import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from '../App';

// Test para verificar contenido de la página Home
test('home page shows environment info', () => {
  render(
    <MemoryRouter initialEntries={['/']}>
      <App />
    </MemoryRouter>
  );
  
  expect(screen.getByText(/Welcome to the CI\/CD Demo App/i)).toBeInTheDocument();
});