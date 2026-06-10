import { expect, test } from 'vitest';
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders cocopure brand', () => {
  render(<App />);
  const brand = screen.getByText(/CocoPure/i);
  expect(brand).toBeDefined();
});
