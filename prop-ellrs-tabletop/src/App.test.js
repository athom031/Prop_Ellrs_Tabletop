import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the game title', () => {
  window.matchMedia = () => ({
    matches: false,
    addEventListener: jest.fn(),
    removeEventListener: jest.fn(),
  });
  render(<App />);
  expect(screen.getByRole('heading', {name: /prop ellr's tabletop journey/i})).toBeInTheDocument();
});
