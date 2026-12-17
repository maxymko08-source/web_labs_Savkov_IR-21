import { render, screen, within } from '@testing-library/react';
import App from '../App';

test('renders the reference Home structure using farm entities', () => {
  render(<App />);
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Discover farms.');
  expect(screen.getByRole('navigation', { name: 'Main navigation' })).toBeInTheDocument();
  const cards = screen.getAllByRole('article');
  expect(cards).toHaveLength(3);
  ['Kyiv Region', 'Lviv Region', 'Odesa Region'].forEach((location, index) => {
    expect(within(cards[index]).getByRole('heading', { name: location })).toBeInTheDocument();
    expect(within(cards[index]).getByText('Animals')).toBeInTheDocument();
    expect(within(cards[index]).getByText('Fan power')).toBeInTheDocument();
  });
  expect(screen.getByRole('contentinfo')).toBeInTheDocument();
});

test('keeps future features view-only and links the hero to featured farms', () => {
  render(<App />);
  expect(screen.getByRole('button', { name: 'Catalog' })).toBeDisabled();
  expect(screen.getByRole('button', { name: 'Cart, 0 items' })).toBeDisabled();
  expect(screen.getByRole('link', { name: 'Show more' })).toHaveAttribute('href', '#featured');
  expect(screen.getByRole('region', { name: 'Featured farms' })).toHaveAttribute('id', 'featured');
});
