import { Product } from "./types";

export const productsMock: Product[] = [
  {
    id: "prd-001",
    nome: "Ácido Clorídrico 33%",
    fornecedor: "Fornecedor Alfa",
    setor: "Tratamento de Água",
    status: "EM_ANALISE",
    palavraAdvertencia: "PERIGO",
    frasesH: ["H290", "H314"],
    pictogramas: ["corrosivo"],
    fdsFileName: "FDS_AcidoCloridrico.pdf",
    updatedAt: "2026-01-17",
    reviews: {
      MEIO_AMBIENTE: { status: "PENDENTE" },
      SST: { status: "APROVADO", parecer: "EPI e armazenamento OK." },
      SAUDE: { status: "PENDENTE" },
    },
  },
  {
    id: "prd-002",
    nome: "Álcool Isopropílico",
    fornecedor: "Fornecedor Beta",
    setor: "Manutenção",
    status: "APROVADO",
    palavraAdvertencia: "ATENCAO",
    frasesH: ["H225", "H319", "H336"],
    pictogramas: ["inflamavel", "irritante"],
    fdsFileName: "FDS_Isopropanol.pdf",
    updatedAt: "2026-01-10",
    reviews: {
      MEIO_AMBIENTE: { status: "APROVADO" },
      SST: { status: "APROVADO" },
      SAUDE: { status: "APROVADO" },
    },
  },
];
