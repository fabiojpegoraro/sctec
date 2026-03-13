import { render, screen, waitFor, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Provider } from 'react-redux';
import { makeStore } from '@/store';
import EditPage from '../[id]/edit/page';
import { useRouter, useParams } from 'next/navigation';

jest.mock('next/navigation', () => ({
  useRouter: jest.fn(),
  useParams: jest.fn(),
}));

global.fetch = jest.fn();

const mockEmpreendimento = {
  id: '123',
  nome: 'Empreendimento Existente',
  nomeEmpreendedor: 'Roberto Justus',
  municipio: 'Joinville',
  segmento: 'Comércio',
  contato: 'contato@roberto.biz',
  status: 'inativo',
};

describe('EditEmpreendimentoForm Integration', () => {
  let store: ReturnType<typeof makeStore>;
  let mockPush: jest.Mock;

  beforeEach(() => {
    store = makeStore();
    mockPush = jest.fn();
    (useRouter as jest.Mock).mockReturnValue({ push: mockPush });
    (useParams as jest.Mock).mockReturnValue({ id: '123' });
    (global.fetch as jest.Mock).mockClear();
  });

  const renderWithProviders = (component: React.ReactNode, initialState?: any) => {
    if (initialState) {
      store.dispatch({
        type: 'empreendimentos/fetchEmpreendimentos/fulfilled',
        payload: initialState.empreendimentos,
      });
    }
    return render(<Provider store={store}>{component}</Provider>);
  };

  it('renders loading state when empreendimento is not found in store', () => {
    renderWithProviders(<EditPage />);
    expect(screen.getByText('Carregando...')).toBeInTheDocument();
  });

  it('loads empreendimento data into the form', async () => {
    renderWithProviders(<EditPage />, { empreendimentos: [mockEmpreendimento] });

    expect(screen.getByText('Editar Empreendimento')).toBeInTheDocument();

    const nameInput = screen.getByLabelText(/Nome do empreendimento/i) as HTMLInputElement;
    expect(nameInput.value).toBe('Empreendimento Existente');

    const empreendedorInput = screen.getByLabelText(/Nome do\(a\) empreendedor\(a\)/i) as HTMLInputElement;
    expect(empreendedorInput.value).toBe('Roberto Justus');

    const contatoInput = screen.getByLabelText(/E-mail ou meio de contato/i) as HTMLInputElement;
    expect(contatoInput.value).toBe('contato@roberto.biz');
  });

  it('submits updated data and navigates to empreendimentos page', async () => {
    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: async () => ({ ...mockEmpreendimento, nome: 'Empreendimento Atualizado' }),
    });

    const user = userEvent.setup();
    renderWithProviders(<EditPage />, { empreendimentos: [mockEmpreendimento] });

    const nameInput = screen.getByLabelText(/Nome do empreendimento/i);
    await user.clear(nameInput);
    await user.type(nameInput, 'Empreendimento Atualizado');

    await user.click(screen.getByTestId('save-button'));

    await waitFor(() => {
      expect(global.fetch).toHaveBeenCalledWith(
        'http://localhost:3001/empreendimentos/123',
        expect.objectContaining({
          method: 'PUT',
        }),
      );
      expect(mockPush).toHaveBeenCalledWith('/empreendimentos');
    });
  });

  it('navigates back to empreendimentos page when cancel is clicked', async () => {
    const user = userEvent.setup();
    renderWithProviders(<EditPage />, { empreendimentos: [mockEmpreendimento] });

    await user.click(screen.getByTestId('cancel-button'));

    expect(mockPush).toHaveBeenCalledWith('/empreendimentos');
  });
});
