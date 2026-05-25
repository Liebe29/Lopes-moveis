export interface Product {
  id: number;
  nome: string;
  precoBase: number;
  icone: string;
  rating: number;
  categoria: 'moveis' | 'construcao';
  descricao: string;
  destaque: boolean;
  freteGratis: boolean;
}

export interface CartItem {
  id: string; // Unique ID for each item added with specific services
  produtoId: number;
  nome: string;
  precoBase: number;
  servicoAdicionado: 'montagem' | 'desmontagem' | null;
  servicoPreco: number;
  precoTotalItem: number;
  icone: string;
}

export interface PaymentDetails {
  cardBrand?: string;
  installments?: number;
  pixChave?: string;
  trocoPara?: number;
}

export interface PaymentTransaction {
  id: string;
  data: string;
  clienteNome: string;
  clienteEmail: string;
  clienteCep: string;
  clienteEndereco: string;
  itens: {
    nome: string;
    servico: string | null;
    preco: number;
  }[];
  metodoPagamento: 'pix' | 'cartao' | 'dinheiro';
  subtotal: number;
  desconto: number;
  total: number;
  status: 'aprovado' | 'pendente' | 'estornado';
  detalhes?: PaymentDetails;
}

export interface Address {
  cep: string;
  rua: string;
  numero: string;
  bairro: string;
  cidade: string;
  uf: string;
}
