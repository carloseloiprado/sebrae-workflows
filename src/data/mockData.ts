export type FlowType =
  | "novo-ponto"
  | "indicacao-agente"
  | "atualizacao-dados"
  | "indisponibilidade"
  | "rescisao"
  | "desligamento-agente";

export type Status = "em-andamento" | "pendente" | "concluido" | "critico";

export interface WorkflowStep {
  number: number;
  title: string;
  description: string;
  responsible: string;
}

export interface Workflow {
  id: FlowType;
  name: string;
  description: string;
  icon: string;
}

export interface WorkflowWithSteps extends Workflow {
  steps: WorkflowStep[];
}

export interface Solicitation {
  id: string;
  flowId: FlowType;
  partnerName: string;
  regional: string;
  openDate: string;
  currentStep: number;
  status: Status;
  reason: string;
}

export const workflows: WorkflowWithSteps[] = [
  {
    id: "novo-ponto",
    name: "Novo Ponto da Rede",
    description: "Processo de adesão de novo ponto parceiro à Rede Aqui Tem Sebrae",
    icon: "MapPin",
    steps: [
      { number: 1, title: "Solicitação de Adesão", description: "Parceiro interessado preenche formulário de interesse e envia documentação inicial (CNPJ, contrato social, dados do responsável).", responsible: "Parceiro" },
      { number: 2, title: "Análise de Elegibilidade", description: "Regional verifica se o parceiro atende aos critérios mínimos: estrutura física, quadro de pessoal e abrangência territorial.", responsible: "Regional" },
      { number: 3, title: "Visita Técnica", description: "Equipe da URC realiza visita presencial para validar as condições do espaço e alinhar expectativas com o parceiro.", responsible: "URC" },
      { number: 4, title: "Elaboração do Termo de Parceria", description: "Jurídico e URC elaboram o Termo de Cooperação Técnica com todas as obrigações das partes.", responsible: "URC / Jurídico" },
      { number: 5, title: "Assinatura do Termo", description: "Parceiro e representante do Sebrae Minas assinam o termo de parceria digitalmente via Fluig.", responsible: "Parceiro / Sebrae" },
      { number: 6, title: "Cadastro no Sistema", description: "Ponto parceiro é cadastrado no sistema FOCO e no Time Sebrae com todas as informações e documentos digitalizados.", responsible: "URC" },
      { number: 7, title: "Capacitação Inicial", description: "Agentes do novo ponto participam de treinamento obrigatório sobre os serviços Sebrae e uso dos sistemas.", responsible: "Regional" },
      { number: 8, title: "Ativação do Ponto", description: "Ponto é oficialmente ativado na Rede, recebe kit de comunicação visual e começa a operar.", responsible: "URC" },
    ],
  },
  {
    id: "indicacao-agente",
    name: "Indicação de Agente",
    description: "Fluxo para indicação e cadastro de novo agente de atendimento em ponto parceiro",
    icon: "UserPlus",
    steps: [
      { number: 1, title: "Indicação pelo Parceiro", description: "Ponto parceiro indica colaborador para atuar como agente de atendimento, enviando dados pessoais e currículo.", responsible: "Parceiro" },
      { number: 2, title: "Validação do Perfil", description: "Regional avalia perfil do candidato: escolaridade, habilidades de comunicação e compatibilidade com o cargo.", responsible: "Regional" },
      { number: 3, title: "Entrevista e Alinhamento", description: "URC realiza entrevista com o candidato para apresentar as responsabilidades e confirmar comprometimento.", responsible: "URC" },
      { number: 4, title: "Documentação", description: "Parceiro envia documentação completa do agente: CPF, RG, comprovante de escolaridade e foto.", responsible: "Parceiro" },
      { number: 5, title: "Cadastro no Sistema", description: "Agente é cadastrado no Time Sebrae e recebe acesso aos sistemas necessários para o atendimento.", responsible: "URC" },
      { number: 6, title: "Capacitação Obrigatória", description: "Agente realiza trilha de capacitação online e presencial sobre produtos, serviços e ferramentas Sebrae.", responsible: "Regional / Agente" },
    ],
  },
  {
    id: "atualizacao-dados",
    name: "Atualização de Dados",
    description: "Processo para atualização de informações cadastrais do ponto parceiro ou agente",
    icon: "RefreshCw",
    steps: [
      { number: 1, title: "Solicitação de Atualização", description: "Parceiro ou Regional solicita atualização de dados cadastrais informando o que precisa ser alterado.", responsible: "Parceiro / Regional" },
      { number: 2, title: "Envio de Documentação", description: "Parceiro envia documentos que comprovam as novas informações (ex: novo CNPJ, comprovante de endereço).", responsible: "Parceiro" },
      { number: 3, title: "Validação pela URC", description: "URC confere a documentação recebida e valida a consistência das informações solicitadas.", responsible: "URC" },
      { number: 4, title: "Atualização nos Sistemas", description: "Dados são atualizados no FOCO, Time Sebrae e demais sistemas integrados conforme necessário.", responsible: "URC" },
      { number: 5, title: "Confirmação ao Parceiro", description: "Parceiro recebe confirmação por e-mail de que os dados foram atualizados com sucesso.", responsible: "URC" },
    ],
  },
  {
    id: "indisponibilidade",
    name: "Indisponibilidade Temporária",
    description: "Registro e acompanhamento de indisponibilidade temporária de ponto parceiro",
    icon: "PauseCircle",
    steps: [
      { number: 1, title: "Notificação de Indisponibilidade", description: "Parceiro comunica período de indisponibilidade com justificativa e data prevista de retorno.", responsible: "Parceiro" },
      { number: 2, title: "Avaliação da Justificativa", description: "Regional avalia o motivo e valida se a indisponibilidade está dentro dos termos do contrato.", responsible: "Regional" },
      { number: 3, title: "Registro no Sistema", description: "URC registra a indisponibilidade no sistema com período e motivo, alterando o status do ponto.", responsible: "URC" },
      { number: 4, title: "Monitoramento", description: "Regional acompanha o período de indisponibilidade e mantém contato com o parceiro.", responsible: "Regional" },
      { number: 5, title: "Reativação", description: "Parceiro comunica retorno e URC reativa o ponto no sistema após confirmação das condições de atendimento.", responsible: "Parceiro / URC" },
    ],
  },
  {
    id: "rescisao",
    name: "Rescisão de Parceria",
    description: "Fluxo de encerramento formal da parceria com um ponto da rede",
    icon: "FileX",
    steps: [
      { number: 1, title: "Comunicação de Rescisão", description: "Parceiro ou Sebrae comunica formalmente a intenção de rescindir a parceria com justificativa.", responsible: "Parceiro / Regional" },
      { number: 2, title: "Análise e Mediação", description: "Regional avalia os motivos e tenta mediar eventual reversão da situação antes de prosseguir.", responsible: "Regional" },
      { number: 3, title: "Elaboração do Termo de Rescisão", description: "Jurídico elabora o Termo de Rescisão com as condições, pendências e prazos acordados.", responsible: "Jurídico" },
      { number: 4, title: "Assinatura do Termo", description: "Ambas as partes assinam o Termo de Rescisão digitalmente via Fluig.", responsible: "Parceiro / Sebrae" },
      { number: 5, title: "Encerramento Operacional", description: "Parceiro devolve materiais, cancela acessos e encerra operações de atendimento.", responsible: "Parceiro" },
      { number: 6, title: "Inativação nos Sistemas", description: "URC inativa o ponto em todos os sistemas e arquiva documentação conforme política de retenção.", responsible: "URC" },
    ],
  },
  {
    id: "desligamento-agente",
    name: "Desligamento de Agente",
    description: "Processo de desligamento de agente de atendimento de ponto parceiro",
    icon: "UserMinus",
    steps: [
      { number: 1, title: "Comunicação do Desligamento", description: "Parceiro comunica o desligamento do agente informando o motivo e data efetiva de saída.", responsible: "Parceiro" },
      { number: 2, title: "Validação pela Regional", description: "Regional registra a solicitação e verifica se há pendências de atendimento ou capacitações em aberto.", responsible: "Regional" },
      { number: 3, title: "Cancelamento de Acessos", description: "URC cancela todos os acessos do agente nos sistemas: Time Sebrae, FOCO e demais plataformas.", responsible: "URC" },
      { number: 4, title: "Inativação Cadastral", description: "Agente é inativado no cadastro, mantendo histórico de atendimentos realizados para fins de auditoria.", responsible: "URC" },
      { number: 5, title: "Confirmação ao Parceiro", description: "Parceiro recebe confirmação do desligamento e orientações sobre substituição do agente, se necessário.", responsible: "URC" },
    ],
  },
];

export const solicitations: Solicitation[] = [
  { id: "SOL-001", flowId: "novo-ponto", partnerName: "Prefeitura de Araguari", regional: "Regional Triângulo Norte", openDate: "2024-03-10", currentStep: 3, status: "em-andamento", reason: "Expansão da rede no interior do Triângulo Mineiro" },
  { id: "SOL-002", flowId: "novo-ponto", partnerName: "ACIM – Assoc. Comercial de Ituiutaba", regional: "Regional Triângulo Norte", openDate: "2024-03-05", currentStep: 6, status: "pendente", reason: "Documentação pendente de assinatura" },
  { id: "SOL-003", flowId: "novo-ponto", partnerName: "CDL Patos de Minas", regional: "Regional Alto Paranaíba", openDate: "2024-02-20", currentStep: 8, status: "concluido", reason: "Novo ponto na região do Alto Paranaíba" },
  { id: "SOL-004", flowId: "novo-ponto", partnerName: "ACIB Betim", regional: "Regional Metropolitana", openDate: "2024-03-15", currentStep: 1, status: "critico", reason: "Urgência – demanda política da prefeitura local" },
  { id: "SOL-005", flowId: "indicacao-agente", partnerName: "Prefeitura de Uberlândia", regional: "Regional Triângulo Norte", openDate: "2024-03-12", currentStep: 2, status: "em-andamento", reason: "Substituição de agente desligado" },
  { id: "SOL-006", flowId: "indicacao-agente", partnerName: "ACIL Lavras", regional: "Regional Sul de Minas", openDate: "2024-03-01", currentStep: 6, status: "concluido", reason: "Ampliação da equipe de atendimento" },
  { id: "SOL-007", flowId: "atualizacao-dados", partnerName: "CDL Montes Claros", regional: "Regional Norte de Minas", openDate: "2024-03-14", currentStep: 1, status: "pendente", reason: "Atualização de endereço e responsável técnico" },
  { id: "SOL-008", flowId: "atualizacao-dados", partnerName: "Prefeitura de Varginha", regional: "Regional Sul de Minas", openDate: "2024-03-08", currentStep: 4, status: "em-andamento", reason: "Mudança de gestor municipal responsável pelo ponto" },
  { id: "SOL-009", flowId: "indisponibilidade", partnerName: "ACIAR Araxá", regional: "Regional Alto Paranaíba", openDate: "2024-03-11", currentStep: 3, status: "critico", reason: "Reforma do espaço físico – prazo excedido" },
  { id: "SOL-010", flowId: "indisponibilidade", partnerName: "CDL Unaí", regional: "Regional Noroeste", openDate: "2024-03-13", currentStep: 1, status: "em-andamento", reason: "Férias coletivas dos funcionários" },
  { id: "SOL-011", flowId: "rescisao", partnerName: "Prefeitura de João Monlevade", regional: "Regional Centro-Leste", openDate: "2024-02-28", currentStep: 4, status: "em-andamento", reason: "Nova gestão municipal sem interesse em continuar" },
  { id: "SOL-012", flowId: "rescisao", partnerName: "ACIP Pará de Minas", regional: "Regional Centro-Oeste", openDate: "2024-02-15", currentStep: 6, status: "concluido", reason: "Encerramento de atividades da associação" },
  { id: "SOL-013", flowId: "desligamento-agente", partnerName: "CDL Divinópolis", regional: "Regional Centro-Oeste", openDate: "2024-03-15", currentStep: 2, status: "em-andamento", reason: "Agente pediu demissão do parceiro" },
  { id: "SOL-014", flowId: "desligamento-agente", partnerName: "Prefeitura de Governador Valadares", regional: "Regional Rio Doce", openDate: "2024-03-09", currentStep: 5, status: "concluido", reason: "Transferência de setor do colaborador" },
];

export const dashboardStats = {
  totalActivePontos: 247,
  adesoesPendentes: 12,
  agentesAtivos: 389,
  rescisoesPendentes: 4,
};

export const REGIONAIS = [
  "Regional Triângulo Norte",
  "Regional Triângulo Sul",
  "Regional Alto Paranaíba",
  "Regional Sul de Minas",
  "Regional Norte de Minas",
  "Regional Centro-Oeste",
  "Regional Centro-Leste",
  "Regional Noroeste",
  "Regional Rio Doce",
  "Regional Metropolitana",
  "Regional Zona da Mata",
  "Regional Mucuri",
];
