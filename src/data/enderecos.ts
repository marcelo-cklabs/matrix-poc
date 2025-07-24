import { Endereco } from '../types'

export const enderecos: Endereco[] = [
  // Goiânia - GO
  {
    id: 'endereco-001',
    logradouro: 'Rua C-255',
    numero: '123',
    complemento: 'Esquina com Av. 85',
    bairro: 'Setor Nova Suíça',
    codigoPostal: '74280-220',
    cidadeId: 'cidade-br-017', // Goiânia
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z'
  },
  {
    id: 'endereco-002',
    logradouro: 'Avenida Novo Mundo',
    numero: '789',
    bairro: 'Jardim Novo Mundo',
    codigoPostal: '74713-400',
    cidadeId: 'cidade-br-017', // Goiânia
    createdAt: '2024-01-10T00:00:00Z',
    updatedAt: '2024-01-10T00:00:00Z'
  },
  // Aparecida de Goiânia - GO
  {
    id: 'endereco-003',
    logradouro: 'Rua Aparecida',
    numero: '456',
    bairro: 'Centro',
    codigoPostal: '74920-000',
    cidadeId: 'cidade-br-046', // Aparecida de Goiânia
    createdAt: '2024-01-15T00:00:00Z',
    updatedAt: '2024-01-15T00:00:00Z'
  },
  // Anápolis - GO
  {
    id: 'endereco-004',
    logradouro: 'Avenida Central',
    numero: '321',
    bairro: 'Setor Central',
    codigoPostal: '75001-970',
    cidadeId: 'cidade-br-anapolis', // Anápolis
    createdAt: '2024-01-20T00:00:00Z',
    updatedAt: '2024-01-20T00:00:00Z'
  },
  // Brasília - DF
  {
    id: 'endereco-005',
    logradouro: 'SQN 315 Bloco A',
    numero: '102',
    bairro: 'Asa Norte',
    codigoPostal: '70766-010',
    cidadeId: 'cidade-br-020', // Brasília
    createdAt: '2024-01-25T00:00:00Z',
    updatedAt: '2024-01-25T00:00:00Z'
  },
  {
    id: 'endereco-006',
    logradouro: 'Avenida das Araucárias',
    numero: '654',
    bairro: 'Águas Claras',
    codigoPostal: '71906-550',
    cidadeId: 'cidade-br-020', // Brasília
    createdAt: '2024-01-30T00:00:00Z',
    updatedAt: '2024-01-30T00:00:00Z'
  },
  // São Paulo - SP
  {
    id: 'endereco-007',
    logradouro: 'Rua Augusta',
    numero: '1250',
    bairro: 'Consolação',
    codigoPostal: '01305-100',
    cidadeId: 'cidade-br-024', // São Paulo
    createdAt: '2024-02-01T00:00:00Z',
    updatedAt: '2024-02-01T00:00:00Z'
  },
  // Rio de Janeiro - RJ
  {
    id: 'endereco-008',
    logradouro: 'Avenida Atlântica',
    numero: '1500',
    bairro: 'Copacabana',
    codigoPostal: '22021-000',
    cidadeId: 'cidade-br-023', // Rio de Janeiro
    createdAt: '2024-02-05T00:00:00Z',
    updatedAt: '2024-02-05T00:00:00Z'
  },
  // Belo Horizonte - MG
  {
    id: 'endereco-009',
    logradouro: 'Avenida Afonso Pena',
    numero: '3000',
    bairro: 'Centro',
    codigoPostal: '30130-009',
    cidadeId: 'cidade-br-022', // Belo Horizonte
    createdAt: '2024-02-10T00:00:00Z',
    updatedAt: '2024-02-10T00:00:00Z'
  },
  // Curitiba - PR
  {
    id: 'endereco-010',
    logradouro: 'Rua XV de Novembro',
    numero: '999',
    bairro: 'Centro',
    codigoPostal: '80020-310',
    cidadeId: 'cidade-br-025', // Curitiba
    createdAt: '2024-02-15T00:00:00Z',
    updatedAt: '2024-02-15T00:00:00Z'
  },
  // Porto Alegre - RS
  {
    id: 'endereco-011',
    logradouro: 'Rua dos Andradas',
    numero: '1234',
    bairro: 'Centro Histórico',
    codigoPostal: '90020-000',
    cidadeId: 'cidade-br-026', // Porto Alegre
    createdAt: '2024-02-20T00:00:00Z',
    updatedAt: '2024-02-20T00:00:00Z'
  },
  // Salvador - BA
  {
    id: 'endereco-012',
    logradouro: 'Avenida Sete de Setembro',
    numero: '789',
    bairro: 'Corredor da Vitória',
    codigoPostal: '40080-001',
    cidadeId: 'cidade-br-009', // Salvador
    createdAt: '2024-02-25T00:00:00Z',
    updatedAt: '2024-02-25T00:00:00Z'
  }
]
