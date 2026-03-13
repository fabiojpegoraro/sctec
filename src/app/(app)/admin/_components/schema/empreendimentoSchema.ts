import { z } from "zod";

export const empreendimentoSchema = z.object({
  nome: z.string().min(1, "O nome do empreendimento é obrigatório"),
  nomeEmpreendedor: z
    .string()
    .min(1, "O nome do(a) empreendedor(a) é obrigatório"),
  municipio: z.string().min(1, "O município é obrigatório"),
  segmento: z.string().min(1, "O segmento de atuação é obrigatório"),
  contato: z.string().min(1, "O e-mail ou meio de contato é obrigatório"),
  status: z.string().min(1, "O status é obrigatório"),
});

export type EmpreendimentoSchema = z.infer<typeof empreendimentoSchema>;
