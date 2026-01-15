export interface LeadFormData {
  nome: string;
  cargo: string;
  instituicao: string;
  cidade: string;
  email: string;
  whatsapp: string;
  tipo: 'Prefeitura' | 'Clínica' | 'Hospital' | 'Outro';
  mensagem?: string;
}

export interface ApiResponse<T = any> {
  success: boolean;
  message?: string;
  data?: T;
  error?: string;
}
