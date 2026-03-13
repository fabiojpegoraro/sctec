import { render, screen, waitFor, fireEvent } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Provider } from "react-redux";
import { makeStore } from "@/store";
import EmpreendimentosPage from "../page";
import { useRouter } from "next/navigation";

jest.mock("next/navigation", () => ({
  useRouter: jest.fn(),
}));

global.fetch = jest.fn();

const mockEmpreendimentos = [
  {
    id: "1",
    nome: "Empreendimento A",
    nomeEmpreendedor: "Ana Carolina",
    municipio: "Blumenau",
    segmento: "Tecnologia",
    contato: "ana@tech.com",
    status: "ativo",
  },
  {
    id: "2",
    nome: "Empreendimento B",
    nomeEmpreendedor: "Bruno Souza",
    municipio: "Joinville",
    segmento: "Indústria",
    contato: "bruno@ind.com",
    status: "inativo",
  },
];

describe("EmpreendimentosPage Integration", () => {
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

  it("fetches and displays empreendimentos on mount", async () => {
    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: async () => mockEmpreendimentos,
    });

    renderWithProviders(<EmpreendimentosPage />);

    expect(global.fetch).toHaveBeenCalledWith(
      "http://localhost:3001/empreendimentos",
      expect.any(Object),
    );

    await waitFor(() => {
      expect(screen.getByText("Empreendimento A")).toBeInTheDocument();
      expect(screen.getByText("Empreendimento B")).toBeInTheDocument();
    });
  });

  it("filters empreendimentos by search query", async () => {
    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: async () => [
        ...mockEmpreendimentos,
        {
          id: "3",
          nome: "Inovação C",
          nomeEmpreendedor: "Carlos",
          municipio: "Florianópolis",
          segmento: "Serviços",
          contato: "carlos@ino.br",
          status: "ativo",
        },
      ],
    });

    const user = userEvent.setup();
    renderWithProviders(<EmpreendimentosPage />);

    await waitFor(() => {
      expect(screen.getByText("Empreendimento A")).toBeInTheDocument();
    });
    expect(screen.getByText("Inovação C")).toBeInTheDocument();

    const searchInput = screen.getByRole("textbox"); // the searchbar
    await user.type(searchInput, "Inovação");

    await waitFor(() => {
      expect(screen.getByText("Inovação C")).toBeInTheDocument();
    });
    expect(screen.queryByText("Empreendimento A")).not.toBeInTheDocument();
  });

  it("navigates to create empreendimento page when Cadastrar Empreendimento is clicked", async () => {
    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: async () => mockEmpreendimentos,
    });

    store.dispatch({
      type: "auth/login/fulfilled",
      payload: {
        user: { email: "admin@example.com", role: "admin" },
        token: "fake",
      },
    });

    const user = userEvent.setup();
    renderWithProviders(<EmpreendimentosPage />);

    await waitFor(() => {
      expect(screen.getByText("Empreendimento A")).toBeInTheDocument();
    });

    const createBtn = screen.getByRole("button", { name: /cadastrar empreendimento/i });
    await user.click(createBtn);

    expect(mockPush).toHaveBeenCalledWith("/admin/create");
  });
});
