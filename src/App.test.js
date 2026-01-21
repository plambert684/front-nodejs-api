import { render, screen, waitFor } from '@testing-library/react';
import App from './App';

test('renders boutique title', async () => {
  render(<App />);
  const titleElement = await waitFor(() => screen.getByText(/Ma boutique/i));
  expect(titleElement).toBeInTheDocument();
});
