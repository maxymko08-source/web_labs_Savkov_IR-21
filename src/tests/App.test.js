import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { FarmApp } from '../App';

function openPage(path) {
  render(<MemoryRouter initialEntries={[path]}><FarmApp /></MemoryRouter>);
}

test('expands Home and opens the additional farm', () => {
  openPage('/');
  expect(screen.getAllByRole('article')).toHaveLength(3);
  fireEvent.click(screen.getByRole('button', { name: 'View more' }));
  expect(screen.getAllByRole('article')).toHaveLength(4);
  fireEvent.click(screen.getAllByRole('link', { name: 'View more' })[3]);
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Kharkiv Region');
  expect(screen.getByText('4,000 W')).toBeInTheDocument();
});

test('combines text search and both filters, clears them, and opens the correct item', () => {
  openPage('/');
  fireEvent.click(screen.getByRole('link', { name: 'Catalog' }));
  fireEvent.change(screen.getByLabelText('Number of animals'), { target: { value: 'large' } });
  fireEvent.change(screen.getByLabelText('Fan power'), { target: { value: 'low' } });
  expect(screen.getByText(/No matching farms/)).toBeInTheDocument();
  fireEvent.change(screen.getByLabelText('Fan power'), { target: { value: 'high' } });
  expect(screen.getAllByRole('article')).toHaveLength(2);
  fireEvent.change(screen.getByRole('searchbox'), { target: { value: 'BIG IDEA' } });
  expect(screen.getAllByRole('article')).toHaveLength(1);
  fireEvent.click(screen.getByRole('link', { name: 'View more' }));
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Lviv Region');
  fireEvent.click(screen.getByRole('link', { name: 'Farm catalog' }));
  fireEvent.change(screen.getByRole('searchbox'), { target: { value: 'missing' } });
  fireEvent.click(screen.getByRole('button', { name: 'Clear filters' }));
  expect(screen.getAllByRole('article')).toHaveLength(4);
});

test('handles an unknown farm address', () => {
  openPage('/catalog/99');
  expect(screen.getByRole('heading', { name: 'Page not found' })).toBeInTheDocument();
});
