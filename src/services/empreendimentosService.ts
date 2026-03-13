import { Empreendimento, EmpreendimentoCreate } from "@/types/empreendimento";

export const getEmpreendimentosService = async () => {
  const response = await fetch("http://localhost:3001/empreendimentos", {
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token")}`,
    },
  });
  const data = await response.json();
  return data;
};

export const deleteEmpreendimentoService = async (id: string) => {
  const response = await fetch(`http://localhost:3001/empreendimentos/${id}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token")}`,
    },
  });
  const data = await response.json();
  return data;
};

export const createEmpreendimentoService = async (
  empreendimento: EmpreendimentoCreate,
) => {
  const response = await fetch("http://localhost:3001/empreendimentos", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${localStorage.getItem("token")}`,
    },
    body: JSON.stringify(empreendimento),
  });
  const data = await response.json();
  return data;
};

export const updateEmpreendimentoService = async (
  empreendimento: Empreendimento,
) => {
  const response = await fetch(
    `http://localhost:3001/empreendimentos/${empreendimento.id}`,
    {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
      body: JSON.stringify(empreendimento),
    },
  );
  const data = await response.json();
  return data;
};
