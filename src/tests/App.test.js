import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { Provider } from 'react-redux';
import { createAppStore } from '../redux/store';
import { FarmApp } from '../App';

import axios from 'axios';
import farms from './fixtures/farms.fixture';

jest.mock('axios', () => {
  const get = jest.fn();
  return { create: () => ({ get }), get };
});

beforeEach(() => {
  axios.get.mockImplementation(async (path, { params = {} }) => {
    if (path !== '/farms') {
      const farm = farms.find(item => path === `/farms/${item.id}`);
      if (!farm) throw Object.assign(new Error(), { response: { status: 404 } });
      return { data: farm };
    }
    const results = farms.filter(farm =>
      (!params.herd || (params.herd === 'large') === (farm.animals >= 200)) &&
      (!params.power || (params.power === 'high') === (farm.fanPower >= 3000)) &&
      (!params.search || farm.description.toLowerCase().includes(params.search.toLowerCase()))
    );
    return { data: results };
  });
});

function openPage(path) {
  render(
    <Provider store={createAppStore()}>
      <MemoryRouter initialEntries={[path]}><FarmApp /></MemoryRouter>
    </Provider>
  );
}

test('expands Home and opens the additional farm', async () => {
  openPage('/');
  expect(await screen.findAllByRole('article')).toHaveLength(3);
  fireEvent.click(screen.getByRole('button', { name: 'View more' }));
  expect(await screen.findAllByRole('article')).toHaveLength(4);
  fireEvent.click(screen.getAllByRole('link', { name: 'View more' })[3]);
  expect(await screen.findByRole('heading', { name: 'Kharkiv Region', level: 1 })).toBeInTheDocument();
  expect(screen.getByText('4,000 W')).toBeInTheDocument();
});

test('combines text search and both filters, clears them, and opens the correct item', async () => {
  openPage('/');
  fireEvent.click(screen.getByRole('link', { name: 'Catalog' }));
  fireEvent.change(screen.getByLabelText('Number of animals'), { target: { value: 'large' } });
  fireEvent.change(screen.getByLabelText('Fan power'), { target: { value: 'low' } });
  expect(screen.getByRole('status')).toHaveTextContent('Loading farm data');
  expect(await screen.findByText(/No matching farms/)).toBeInTheDocument();
  fireEvent.change(screen.getByLabelText('Fan power'), { target: { value: 'high' } });
  expect(await screen.findAllByRole('article')).toHaveLength(2);
  fireEvent.change(screen.getByRole('searchbox'), { target: { value: 'BIG IDEA' } });
  expect(await screen.findAllByRole('article')).toHaveLength(1);
  fireEvent.click(screen.getByRole('link', { name: 'View more' }));
  expect(await screen.findByRole('heading', { name: 'Lviv Region', level: 1 })).toBeInTheDocument();
  fireEvent.click(screen.getByRole('link', { name: 'Farm catalog' }));
  fireEvent.change(screen.getByRole('searchbox'), { target: { value: 'missing' } });
  fireEvent.click(screen.getByRole('button', { name: 'Clear filters' }));
  expect(await screen.findAllByRole('article')).toHaveLength(4);
});

test('handles an unknown farm address', async () => {
  openPage('/catalog/99');
  expect(await screen.findByRole('heading', { name: 'Page not found' })).toBeInTheDocument();
});

test('adds a farm twice, changes quantity and removes the cart line', async () => {
  openPage('/catalog/1');
  const add = await screen.findByRole('button', { name: 'Add to cart' });
  fireEvent.click(add);
  fireEvent.click(add);
  fireEvent.click(screen.getByRole('link', { name: 'Cart, 2 items' }));
  expect(screen.getByText(/Total amount/)).toHaveTextContent('$170,000');
  fireEvent.click(screen.getByRole('button', { name: /Decrease Kyiv/ }));
  expect(screen.getByText(/Total amount/)).toHaveTextContent('$85,000');
  fireEvent.click(screen.getByRole('button', { name: /Increase Kyiv/ }));
  expect(screen.getByText(/Total amount/)).toHaveTextContent('$170,000');
  fireEvent.click(screen.getByRole('button', { name: 'Remove Kyiv Region' }));
  expect(screen.getByText('Your cart is empty.')).toBeInTheDocument();
});

test('keeps distinct farms across navigation and removes a final unit with minus', async () => {
  openPage('/catalog/1');
  fireEvent.click(await screen.findByText('Add to cart'));
  fireEvent.click(screen.getByText('Farm catalog'));
  fireEvent.click((await screen.findAllByText('View more'))[1]);
  fireEvent.click(await screen.findByText('Add to cart'));
  fireEvent.click(screen.getByText('View cart (1)'));
  expect(screen.getByText(/Total amount/)).toHaveTextContent('$210,000');
  fireEvent.click(screen.getByRole('button', { name: /Decrease Kyiv/ }));
  expect(screen.getByText(/Total amount/)).toHaveTextContent('$125,000');
  expect(screen.queryByText('Kyiv Region')).toBeNull();
});
