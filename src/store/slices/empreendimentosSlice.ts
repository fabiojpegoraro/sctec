import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { Empreendimento, EmpreendimentoCreate } from "@/types/empreendimento";
import {
  createEmpreendimentoService,
  deleteEmpreendimentoService,
  getEmpreendimentosService,
  updateEmpreendimentoService,
} from "@/services/empreendimentosService";

interface EmpreendimentosState {
  empreendimentos: Empreendimento[];
  loading: boolean;
  error: string | null;
}

const initialState: EmpreendimentosState = {
  empreendimentos: [],
  loading: false,
  error: null,
};

export const fetchEmpreendimentos = createAsyncThunk(
  "empreendimentos/fetchEmpreendimentos",
  async () => {
    const response = await getEmpreendimentosService();
    return response;
  },
);

export const deleteEmpreendimento = createAsyncThunk(
  "empreendimentos/deleteEmpreendimento",
  async (id: string) => {
    await deleteEmpreendimentoService(id);
    return id;
  },
);

export const createEmpreendimento = createAsyncThunk(
  "empreendimentos/createEmpreendimento",
  async (empreendimento: EmpreendimentoCreate) => {
    const response = await createEmpreendimentoService(empreendimento);
    return response;
  },
);

export const updateEmpreendimento = createAsyncThunk(
  "empreendimentos/updateEmpreendimento",
  async (empreendimento: Empreendimento) => {
    const response = await updateEmpreendimentoService(empreendimento);
    return response;
  },
);

export const empreendimentosSlice = createSlice({
  name: "empreendimentos",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchEmpreendimentos.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchEmpreendimentos.fulfilled, (state, action) => {
        state.loading = false;
        state.empreendimentos = action.payload;
      })
      .addCase(fetchEmpreendimentos.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Failed to fetch empreendimentos";
      })
      .addCase(deleteEmpreendimento.pending, (state) => {
        state.loading = true;
      })
      .addCase(deleteEmpreendimento.fulfilled, (state, action) => {
        state.loading = false;
        state.empreendimentos = state.empreendimentos.filter(
          (empreendimento) => empreendimento.id !== action.payload,
        );
      })
      .addCase(deleteEmpreendimento.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Failed to delete empreendimento";
      })
      .addCase(createEmpreendimento.pending, (state) => {
        state.loading = true;
      })
      .addCase(createEmpreendimento.fulfilled, (state, action) => {
        state.loading = false;
        state.empreendimentos.push(action.payload);
      })
      .addCase(createEmpreendimento.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Failed to create empreendimento";
      })
      .addCase(updateEmpreendimento.pending, (state) => {
        state.loading = true;
      })
      .addCase(updateEmpreendimento.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.empreendimentos.findIndex(
          (e) => e.id === action.payload.id,
        );
        if (index !== -1) {
          state.empreendimentos[index] = action.payload;
        }
      })
      .addCase(updateEmpreendimento.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Failed to update empreendimento";
      });
  },
});

export default empreendimentosSlice.reducer;
