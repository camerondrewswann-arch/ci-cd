import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import ProductCard from '../components/ProductCard';

test('renders product information', () => {
  const product = { title: 'Laptop', price: 999.99 };
  render(<ProductCard product={product} onAddToCart={() => {}} />);

  expect(screen.getByText('Laptop')).toBeInTheDocument();
  expect(screen.getByText(/999.99/)).toBeInTheDocument();
});

test('calls onAddToCart when button is clicked', async () => {
  const user = userEvent.setup();
  const mockAdd = jest.fn();
  const product = { title: 'Laptop', price: 999.99 };

  render(<ProductCard product={product} onAddToCart={mockAdd} />);
  await user.click(screen.getByRole('button', { name: /add to cart/i }));

  expect(mockAdd).toHaveBeenCalledTimes(1);
});
