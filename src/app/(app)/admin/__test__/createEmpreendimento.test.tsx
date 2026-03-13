import { render, screen, waitFor, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Provider } from 'react-redux';
import { makeStore } from '@/store';
import CreateEmpreendimentoForm from '../create/page';
import { useRouter } from 'next/navigation';

jest.mock('next/navigation', () => ({
  useRouter: jest.fn(),
}));

global.fetch = jest.fn();

describe('CreateEmpreendimentoForm Integration', () => {
  let store: ReturnType<typeof makeStore>;
  let mockPush: jest.Mock;

  beforeEach(() => {
    store = makeStore();
    mockPush = jest.fn();
    (useRouter as jest.Mock).mockReturnValue({ push: mockPush });
    (global.fetch as jest.Mock).mockClear();
  });

  const renderWithProviders = (component: React.ReactNode) => {
    return render(<Provider store={store}>{component}</Provider>);
  };

  it('submits form successfully and navigates to empreendimentos page', async () => {
    const mockCreatedEmpreendimento = {
      id: '123',
      nome: 'Novo Empreendimento',
      nomeEmpreendedor: 'João da Silva',
      municipio: 'Florianópolis',
      segmento: 'Tecnologia',
      contato: 'joao@email.com',
      status: 'ativo',
    };
    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: async () => mockCreatedEmpreendimento,
    });

    const user = userEvent.setup();
    renderWithProviders(<CreateEmpreendimentoForm />);

    expect(screen.getByText('Cadastrar Empreendimento')).toBeInTheDocument();

    await user.type(screen.getByLabelText(/Nome do empreendimento/i), 'Novo Empreendimento');
    await user.type(screen.getByLabelText(/Nome do\(a\) empreendedor\(a\)/i), 'João da Silva');
    
    // Handling MUI Select interactively
    await user.click(screen.getByLabelText(/Município de Santa Catarina/i));
    await user.click(screen.getByText('Florianópolis'));

    await user.click(screen.getByLabelText(/Segmento de atuação/i));
    await user.click(screen.getByText('Tecnologia'));
    
    await user.type(screen.getByLabelText(/E-mail ou meio de contato/i), 'joao@email.com');
    
    await user.click(screen.getByLabelText(/Status/i));
    await user.click(screen.getByText('Ativo'));

    await user.click(screen.getByTestId('save-button'));

    await waitFor(() => {
      expect(global.fetch).toHaveBeenCalledWith(
        'http://localhost:3001/empreendimentos',
        expect.objectContaining({
          method: 'POST',
        }),
      );
      expect(mockPush).toHaveBeenCalledWith('/empreendimentos');
    });
  });

  it('navigates back to empreendimentos page when cancel is clicked', async () => {
    const user = userEvent.setup();
    renderWithProviders(<CreateEmpreendimentoForm />);

    await user.click(screen.getByTestId('cancel-button'));

    expect(mockPush).toHaveBeenCalledWith('/empreendimentos');
  });

  it('shows validation errors when submitting empty form', async () => {
    const user = userEvent.setup();
    renderWithProviders(<CreateEmpreendimentoForm />);

    await user.click(screen.getByTestId('save-button'));

    expect(global.fetch).not.toHaveBeenCalled();
    expect(mockPush).not.toHaveBeenCalled();
  });
});
