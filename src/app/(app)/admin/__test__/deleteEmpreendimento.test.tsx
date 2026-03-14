import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Provider } from "react-redux";
import { makeStore } from "@/store";
import EmpreendimentosPage from "../../empreendimentos/page";
import { useRouter } from "next/navigation";

jest.mock("next/navigation", () => ({
  useRouter: jest.fn(),
}));

global.fetch = jest.fn();

const mockEmpreendimento = {
  id: "123",
  nome: "Empreendimento para Deletar",
  nomeEmpreendedor: "João Silva",
  municipio: "Florianópolis",
  segmento: "Tecnologia",
  contato: "joao@teste.com",
  status: "ativo",
};

describe("Delete Empreendimento Integration", () => {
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

  it("deletes an empreendimento from the list successfully", async () => {
    // Mock the fetch for the initial load of empreendimentos
    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: async () => [mockEmpreendimento],
    });

    // Mock the fetch for the DELETE request
    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: async () => ({}),
    });

    // Set user as admin so delete button appears
    store.dispatch({
      type: "auth/login/fulfilled",
      payload: {
        user: { email: "admin@empreendimentos.com", role: "admin" },
        token: "fake-token",
      },
    });

    const user = userEvent.setup();
    renderWithProviders(<EmpreendimentosPage />);

    // Wait for the item to appear
    await waitFor(() => {
      expect(screen.getByText("Empreendimento para Deletar")).toBeInTheDocument();
    });

    // Find and click the delete button
    const deleteBtn = screen.getByTestId("delete-button-123");
    await user.click(deleteBtn);

    // Verify fetch was called with DELETE
    await waitFor(() => {
      expect(global.fetch).toHaveBeenCalledWith(
        "http://localhost:3001/empreendimentos/123",
        expect.objectContaining({
          method: "DELETE",
        })
      );
    });

    // Verify success toast appears
    await waitFor(() => {
      expect(screen.getByText("Empreendimento excluído com sucesso")).toBeInTheDocument();
    });
  });
});
