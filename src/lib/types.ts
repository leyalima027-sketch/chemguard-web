export type ReviewArea = "MEIO_AMBIENTE" | "SST" | "SAUDE";
export type ReviewStatus = "PENDENTE" | "APROVADO" | "REPROVADO";
export type ProductStatus = "RASCUNHO" | "EM_ANALISE" | "APROVADO" | "REPROVADO";

export type Product = {
  id: string;
  nome: string;
  fornecedor: string;
  setor: string;
  status: ProductStatus;
  palavraAdvertencia?: "PERIGO" | "ATENCAO";
  frasesH?: string[];
  pictogramas?: string[];
  fdsFileName?: string;
  updatedAt: string;
  reviews: Record<ReviewArea, { status: ReviewStatus; parecer?: string }>;
};

export type FdsExtractionResult = {
  nomeProduto?: string;
  nomeQuimico?: string;
  numeroONU?: string;
  numeroCAS?: string;
  fornecedor?: string;
  palavraAdvertencia?: "PERIGO" | "ATENCAO";
  frasesH: string[];
  frasesP: string[];
  pictogramas: string[];
  classesPerigo: string[];
  componentes?: Array<{
    nome: string;
    cas?: string;
    concentracao?: string;
  }>;
  primeirosSocorros?: {
    inalacao?: string;
    pele?: string;
    olhos?: string;
    ingestao?: string;
  };
  meiosExtincao?: string;
  epiRecomendado?: string[];
  propriedades?: {
    estadoFisico?: string;
    cor?: string;
    odor?: string;
    ph?: string;
    pontoFulgor?: string;
  };
  confianca: "ALTA" | "MEDIA" | "BAIXA";
  secoesFaltantes: string[];
  observacoes: string[];
  rawText?: string;
};
