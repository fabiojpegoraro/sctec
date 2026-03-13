"use client";
import EmpreendimentoCard from "@/app/(app)/empreendimentos/_components/Empreendimento";
import { AlertColor, Box, Tab, Tabs } from "@mui/material";
import { useCallback, useEffect, useMemo, useState } from "react";
import type { RootState } from "@/store";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  deleteEmpreendimento,
  fetchEmpreendimentos,
} from "@/store/slices/empreendimentosSlice";
import { Empreendimento as EmpreendimentoType } from "@/types/empreendimento";
import SearchBar from "./_components/SearchBar";
import Toast from "@/components/Toast";
import { useRouter } from "next/navigation";

const Empreendimentos = () => {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const { empreendimentos } = useAppSelector(
    (state: RootState) => state.empreendimentos,
  );
  const { user } = useAppSelector((state: RootState) => state.auth);
  const [activeTab, setActiveTab] = useState(0);
  const [empreendimentosSearch, setEmpreendimentosSearch] =
    useState<string>("");
  const [sortType, setSortType] = useState<"asc" | "desc">("asc");
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [toast, setToast] = useState({
    open: false,
    message: "",
    severity: "success" as AlertColor,
  });

  const userIsAdmin = user?.role === "admin";

  useEffect(() => {
    dispatch(fetchEmpreendimentos());
  }, []);

  const { empreendimentosList } = useMemo(() => {
    const filteredEmpreendimentos: EmpreendimentoType[] = empreendimentosSearch
      ? empreendimentos.filter((empreendimento: EmpreendimentoType) =>
          empreendimento.nome
            .toLowerCase()
            .includes(empreendimentosSearch.toLowerCase()),
        )
      : empreendimentos;

    const sortedEmpreendimentos: EmpreendimentoType[] =
      filteredEmpreendimentos.toSorted((a, b) => {
        if (sortType === "asc") {
          return a.nome.localeCompare(b.nome);
        } else {
          return b.nome.localeCompare(a.nome);
        }
      });

    return { empreendimentosList: sortedEmpreendimentos };
  }, [empreendimentos, empreendimentosSearch, sortType]);

  const handleDeleteEmpreendimento = useCallback(async (id: string) => {
    try {
      await dispatch(deleteEmpreendimento(id)).unwrap();
      setToast({
        open: true,
        message: "Empreendimento excluído com sucesso",
        severity: "success",
      });
    } catch (error) {
      console.error(error);
      setToast({
        open: true,
        message: "Erro ao excluir empreendimento",
        severity: "error",
      });
    }
  }, []);

  const handleCreateEmpreendimento = () => {
    router.push("/admin/create");
  };

  return (
    <Box sx={{ mt: 15 }}>
      <SearchBar
        isAdmin={userIsAdmin}
        empreendimentosSearch={empreendimentosSearch}
        setEmpreendimentosSearch={setEmpreendimentosSearch}
        sortType={sortType}
        setSortType={setSortType}
        onCreateEmpreendimento={handleCreateEmpreendimento}
      />
      <Tabs value={activeTab} onChange={(e, value) => setActiveTab(value)}>
        <Tab label="Empreendimentos" />
      </Tabs>
      <main>
        {empreendimentosList.map((empreendimento: EmpreendimentoType) => (
          <EmpreendimentoCard
            key={empreendimento.id}
            empreendimento={empreendimento}
            isAdmin={userIsAdmin}
            deleteEmpreendimento={handleDeleteEmpreendimento}
          />
        ))}
      </main>
      <Toast
        open={toast.open}
        onClose={() =>
          setToast({ open: false, message: "", severity: "success" })
        }
        message={toast.message}
        severity={toast.severity}
      />
    </Box>
  );
};

export default Empreendimentos;
