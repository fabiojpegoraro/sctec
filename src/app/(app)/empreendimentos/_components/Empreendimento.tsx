import { Button, Card, CardContent, Chip, Typography } from "@mui/material";
import type { Empreendimento } from "@/types/empreendimento";
import React from "react";
import { useRouter } from "next/navigation";

interface EmpreendimentoProps {
  empreendimento: Empreendimento;
  isAdmin: boolean;
  deleteEmpreendimento: (id: string) => void;
}

const EmpreendimentoCard = React.memo(
  ({ empreendimento, isAdmin, deleteEmpreendimento }: EmpreendimentoProps) => {
    const router = useRouter();
    return (
      <Card sx={{ margin: 3 }}>
        <CardContent>
          <header>
            <Typography variant="h5" data-testid="empreendimento-name">
              {empreendimento.nome}
            </Typography>
            <Typography
              variant="subtitle1"
              color="text.secondary"
              data-testid="empreendimento-empreendedor"
            >
              {empreendimento.nomeEmpreendedor}
            </Typography>
          </header>
          <main>
            <Typography data-testid="empreendimento-municipio">
              Município: {empreendimento.municipio}
            </Typography>
            <Typography data-testid="empreendimento-segmento">
              Segmento: {empreendimento.segmento}
            </Typography>
            <Typography data-testid="empreendimento-contato">
              Contato: {empreendimento.contato}
            </Typography>
            <Chip
              label={empreendimento.status === "ativo" ? "Ativo" : "Inativo"}
              color={empreendimento.status === "ativo" ? "success" : "default"}
              size="small"
              sx={{ mt: 1 }}
              data-testid="empreendimento-status"
            />
          </main>
          {isAdmin && (
            <footer
              style={{
                display: "flex",
                justifyContent: "flex-end",
                gap: 10,
                marginTop: 12,
              }}
            >
              <Button
                variant="outlined"
                color="primary"
                onClick={() => router.push(`/admin/${empreendimento.id}/edit`)}
                data-testid={`edit-button-${empreendimento.id}`}
              >
                Editar
              </Button>
              <Button
                variant="contained"
                color="secondary"
                onClick={() => deleteEmpreendimento(empreendimento.id)}
                data-testid={`delete-button-${empreendimento.id}`}
              >
                Excluir
              </Button>
            </footer>
          )}
        </CardContent>
      </Card>
    );
  },
);

EmpreendimentoCard.displayName = "EmpreendimentoCard";

export default EmpreendimentoCard;
