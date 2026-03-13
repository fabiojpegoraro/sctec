"use client";

import { useRouter } from "next/navigation";
import { createEmpreendimento } from "@/store/slices/empreendimentosSlice";
import { useAppDispatch } from "@/store/hooks";
import EmpreendimentoForm from "../_components/EmpreendimentoForm";
import { EmpreendimentoCreate } from "@/types/empreendimento";

const CreateEmpreendimentoForm = () => {
  const dispatch = useAppDispatch();
  const router = useRouter();

  const handleCreateEmpreendimento = async (data: EmpreendimentoCreate) => {
    await dispatch(createEmpreendimento(data)).unwrap();
    router.push("/empreendimentos");
  };

  return <EmpreendimentoForm onSubmit={handleCreateEmpreendimento} />;
};

export default CreateEmpreendimentoForm;
