import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from '../App';

test('adds a product to the cart and updates the cart display', async () => {
  const user = userEvent.setup();

  render(<App />);

  const addButtons = screen.getAllByRole('button', { name: /add to cart/i });
  await user.click(addButtons[0]);

  expect(screen.getByText(/cart/i)).toBeInTheDocument();
  expect(screen.getByText(/1/)).toBeInTheDocument();
});
