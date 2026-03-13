"use client";

import {
  Box,
  Button,
  Grid2,
  MenuItem,
  TextField,
  Typography,
} from "@mui/material";
import { useForm } from "react-hook-form";
import {
  empreendimentoSchema,
  EmpreendimentoSchema,
} from "./schema/empreendimentoSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { Empreendimento } from "@/types/empreendimento";

const MUNICIPIOS_SC = [
  "Florianópolis",
  "Joinville",
  "Blumenau",
  "São José",
  "Chapecó",
  "Itajaí",
  "Jaraguá do Sul",
  "Criciúma",
  "Palhoça",
  "Brusque",
  "Tubarão",
  "São Bento do Sul",
  "Caçador",
  "Lages",
  "Camboriú",
  "Balneário Camboriú",
  "Navegantes",
  "Concórdia",
  "Videira",
  "Rio do Sul",
];

const SEGMENTOS = [
  { value: "Tecnologia", label: "Tecnologia" },
  { value: "Comercio", label: "Comércio" },
  { value: "Industria", label: "Indústria" },
  { value: "Servicos", label: "Serviços" },
  { value: "Agronegocio", label: "Agronegócio" },
];

interface EmpreendimentoFormProps {
  initialData?: Empreendimento;
  onSubmit: (data: Empreendimento) => void;
}

const EmpreendimentoForm = ({
  initialData,
  onSubmit,
}: EmpreendimentoFormProps) => {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<EmpreendimentoSchema>({
    resolver: zodResolver(empreendimentoSchema),
    defaultValues: initialData
      ? {
          nome: (initialData as unknown as EmpreendimentoSchema).nome ?? "",
          nomeEmpreendedor:
            (initialData as unknown as EmpreendimentoSchema).nomeEmpreendedor ??
            "",
          municipio:
            (initialData as unknown as EmpreendimentoSchema).municipio ?? "",
          segmento:
            (initialData as unknown as EmpreendimentoSchema).segmento ?? "",
          contato:
            (initialData as unknown as EmpreendimentoSchema).contato ?? "",
          status: (initialData as unknown as EmpreendimentoSchema).status ?? "",
        }
      : {
          nome: "",
          nomeEmpreendedor: "",
          municipio: "",
          segmento: "",
          contato: "",
          status: "",
        },
  });

  const onSubmitForm = async (data: EmpreendimentoSchema) => {
    onSubmit(data as unknown as Empreendimento);
  };

  const handleCancel = () => {
    router.push("/empreendimentos");
  };

  return (
    <>
      <Typography
        variant="h5"
        fontWeight={600}
        color="primary"
        sx={{ mt: 15, mx: { xs: 2, md: 15 } }}
      >
        {initialData ? "Editar Empreendimento" : "Cadastrar Empreendimento"}
      </Typography>
      <Box
        component="form"
        onSubmit={handleSubmit(onSubmitForm)}
        sx={{
          display: "flex",
          flexDirection: "column",
          gap: 2,
          mt: 4,
          mx: { xs: 2, md: 15 },
        }}
      >
        {/* Nome do empreendimento */}
        <TextField
          label="Nome do empreendimento"
          variant="outlined"
          data-testid="nome-input"
          {...register("nome")}
          error={!!errors.nome}
          helperText={errors.nome?.message}
          required
        />

        {/* Nome do(a) empreendedor(a) responsável */}
        <TextField
          label="Nome do(a) empreendedor(a) responsável"
          variant="outlined"
          data-testid="nome-empreendedor-input"
          {...register("nomeEmpreendedor")}
          error={!!errors.nomeEmpreendedor}
          helperText={errors.nomeEmpreendedor?.message}
          required
        />

        <Grid2 container spacing={2}>
          {/* Município de Santa Catarina */}
          <Grid2 size={{ xs: 12, md: 4 }}>
            <TextField
              select
              label="Município de Santa Catarina"
              variant="outlined"
              data-testid="municipio-input"
              value={watch("municipio")}
              {...register("municipio")}
              sx={{ width: "100%" }}
              error={!!errors.municipio}
              helperText={errors.municipio?.message}
              required
            >
              {MUNICIPIOS_SC.map((municipio) => (
                <MenuItem key={municipio} value={municipio}>
                  {municipio}
                </MenuItem>
              ))}
            </TextField>
          </Grid2>

          {/* Segmento de atuação */}
          <Grid2 size={{ xs: 12, md: 4 }}>
            <TextField
              select
              label="Segmento de atuação"
              variant="outlined"
              data-testid="segmento-input"
              value={watch("segmento")}
              {...register("segmento")}
              sx={{ width: "100%" }}
              error={!!errors.segmento}
              helperText={errors.segmento?.message}
              required
            >
              {SEGMENTOS.map((seg) => (
                <MenuItem key={seg.value} value={seg.value}>
                  {seg.label}
                </MenuItem>
              ))}
            </TextField>
          </Grid2>

          {/* Status */}
          <Grid2 size={{ xs: 12, md: 4 }}>
            <TextField
              select
              label="Status"
              variant="outlined"
              data-testid="status-input"
              value={watch("status")}
              {...register("status")}
              sx={{ width: "100%" }}
              error={!!errors.status}
              helperText={errors.status?.message}
              required
            >
              <MenuItem value="ativo">Ativo</MenuItem>
              <MenuItem value="inativo">Inativo</MenuItem>
            </TextField>
          </Grid2>
        </Grid2>

        {/* E-mail ou meio de contato */}
        <TextField
          label="E-mail ou meio de contato"
          variant="outlined"
          data-testid="contato-input"
          {...register("contato")}
          error={!!errors.contato}
          helperText={errors.contato?.message}
          required
        />

        <Box
          component="footer"
          sx={{ display: "flex", justifyContent: "flex-end", gap: 2, mt: 10 }}
        >
          <Button
            variant="outlined"
            color="primary"
            onClick={handleCancel}
            data-testid="cancel-button"
          >
            Cancelar
          </Button>
          <Button
            variant="contained"
            color="secondary"
            type="submit"
            data-testid="save-button"
          >
            Salvar
          </Button>
        </Box>
      </Box>
    </>
  );
};

export default EmpreendimentoForm;
