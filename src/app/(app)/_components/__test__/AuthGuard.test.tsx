import { render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { makeStore } from '@/store';
import AuthGuard from '../AuthGuard';
import { useRouter } from 'next/navigation';
import * as tokenUtils from '@/utils/token';

jest.mock('next/navigation', () => ({
  useRouter: jest.fn(),
}));

jest.mock('@/utils/token', () => ({
  ...jest.requireActual('@/utils/token'),
  decodeFakeJwtToken: jest.fn(),
}));

describe('AuthGuard Component', () => {
  let store: ReturnType<typeof makeStore>;
  let mockPush: jest.Mock;

  beforeEach(() => {
    store = makeStore();
    mockPush = jest.fn();
    (useRouter as jest.Mock).mockReturnValue({ push: mockPush });
    
    // Mock localStorage
    Object.defineProperty(window, 'localStorage', {
      value: {
        getItem: jest.fn(),
        setItem: jest.fn(),
        removeItem: jest.fn(),
      },
      writable: true,
    });
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  const renderWithProviders = (component: React.ReactNode) => {
    return render(<Provider store={store}>{component}</Provider>);
  };

  it('redirects to /login if there is no token in localStorage', () => {
    (window.localStorage.getItem as jest.Mock).mockReturnValue(null);

    renderWithProviders(
      <AuthGuard>
        <div data-testid="protected-content">Protected Content</div>
      </AuthGuard>
    );

    expect(window.localStorage.getItem).toHaveBeenCalledWith('token');
    expect(mockPush).toHaveBeenCalledWith('/login');
    // It still returns the children normally in React, 
    // the actual redirection happens via router.push side effect.
    expect(screen.getByTestId('protected-content')).toBeInTheDocument();
  });

  it('decodes the token and sets user in Redux store if token exists', () => {
    const fakeToken = 'fake.encoded.token';
    (window.localStorage.getItem as jest.Mock).mockReturnValue(fakeToken);
    
    const mockDecodedPayload = {
      sub: 'admin@empreendimentos.com',
      role: 'admin',
    };
    (tokenUtils.decodeFakeJwtToken as jest.Mock).mockReturnValue(mockDecodedPayload);

    renderWithProviders(
      <AuthGuard>
        <div data-testid="protected-content">Protected Content</div>
      </AuthGuard>
    );

    expect(window.localStorage.getItem).toHaveBeenCalledWith('token');
    expect(tokenUtils.decodeFakeJwtToken).toHaveBeenCalledWith(fakeToken);
    expect(mockPush).not.toHaveBeenCalled();

    const state = store.getState();
    expect(state.auth.user.email).toBe('admin@empreendimentos.com');
    expect(state.auth.user.role).toBe('admin');
    
    expect(screen.getByTestId('protected-content')).toBeInTheDocument();
  });
});
