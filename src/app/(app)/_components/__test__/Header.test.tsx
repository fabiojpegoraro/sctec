import { render, screen, fireEvent } from '@testing-library/react';
import { Provider } from 'react-redux';
import { makeStore } from '@/store';
import Header from '../Header';
import { useRouter } from 'next/navigation';
import * as tokenUtils from '@/utils/token';

jest.mock('next/navigation', () => ({
  useRouter: jest.fn(),
}));

jest.mock('@/utils/token', () => ({
  clearToken: jest.fn(),
}));

describe('Header Component', () => {
  let store: ReturnType<typeof makeStore>;
  let mockPush: jest.Mock;

  beforeEach(() => {
    store = makeStore();
    mockPush = jest.fn();
    (useRouter as jest.Mock).mockReturnValue({ push: mockPush });
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  const renderWithProviders = (component: React.ReactNode) => {
    return render(<Provider store={store}>{component}</Provider>);
  };

  it('renders the header with title and logout button', () => {
    renderWithProviders(<Header />);

    expect(screen.getByText('GESTÃO DE EMPREENDIMENTOS')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /sair/i })).toBeInTheDocument();
  });

  it('handles logout process correctly (dispatches logout action, clears token, and redirects to /login)', () => {
    // Initial state check - assuming default state is logged out, but let's dispatch a login to ensure a change.
    // However, the action `logout` in authSlice sets user to null and token to null.
    store.dispatch({
      type: 'auth/login/fulfilled',
      payload: { user: { email: 'admin@test.com', role: 'admin' }, token: 'abc' },
    });

    renderWithProviders(<Header />);

    const logoutButton = screen.getByRole('button', { name: /sair/i });
    fireEvent.click(logoutButton);

    const state = store.getState();
    expect(state.auth.user).toEqual({ email: '', role: '' });

    expect(tokenUtils.clearToken).toHaveBeenCalled();
    expect(mockPush).toHaveBeenCalledWith('/login');
  });
});
