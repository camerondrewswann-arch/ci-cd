import { render, screen } from '@testing-library/react';
import Cart from '../components/Cart';

test('renders cart items and total', () => {
  const items = [
    { id: 1, title: 'Laptop', price: 1000, quantity: 1 },
    { id: 2, title: 'Mouse', price: 50, quantity: 2 },
  ];

  render(<Cart cartItems={items} />);

  expect(screen.getByText('Laptop')).toBeInTheDocument();
  expect(screen.getByText('Mouse')).toBeInTheDocument();
  expect(screen.getByText(/1100/i)).toBeInTheDocument();
});
