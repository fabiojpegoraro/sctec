"use client";

import { RootState } from "@/store";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import EmpreendimentoForm from "../../_components/EmpreendimentoForm";
import { Box } from "@mui/material";
import { useParams, useRouter } from "next/navigation";
import { updateEmpreendimento } from "@/store/slices/empreendimentosSlice";
import { Empreendimento } from "@/types/empreendimento";

const EditPage = () => {
  const dispatch = useAppDispatch();
  const params = useParams();
  const router = useRouter();

  const id = params?.id as string;

  const empreendimento = useAppSelector((state: RootState) =>
    state.empreendimentos.empreendimentos.find(
      (empreendimento) => String(empreendimento.id) === id,
    ),
  );

  const handleUpdateEmpreendimento = async (data: Empreendimento) => {
    await dispatch(updateEmpreendimento({ ...data, id })).unwrap();
    router.push("/empreendimentos");
  };

  if (!empreendimento)
    return (
      <Box sx={{ mt: 15 }}>
        <p>Carregando...</p>
      </Box>
    );

  return (
    <EmpreendimentoForm
      initialData={empreendimento}
      onSubmit={handleUpdateEmpreendimento}
    />
  );
};

export default EditPage;
