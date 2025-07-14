import { UsuarioEcxus } from '../types'

export const usuariosEcxus: UsuarioEcxus[] = [
  // GERENTE DE SUPORTE (pode mexer em qualquer chamado)
  {
    id: 'user-ecxus-001',
    nome: 'Carlos Roberto Silva',
    email: 'carlos.silva@ecxus.com.br',
    perfil: 'gerente_suporte',
    ativo: true,
    telefone: '(62) 3201-5001',
    ultimoLogin: '2024-07-13T08:30:00Z',
    createdAt: '2023-06-01T00:00:00Z',
    updatedAt: '2024-07-13T08:30:00Z'
  },
  
  // TÉCNICOS DE SUPORTE (só podem mexer nos próprios chamados ou assumir outros)
  {
    id: 'user-ecxus-002',
    nome: 'Ana Paula Oliveira',
    email: 'ana.oliveira@ecxus.com.br',
    perfil: 'tecnico_suporte',
    ativo: true,
    telefone: '(62) 3201-5002',
    ultimoLogin: '2024-07-13T09:15:00Z',
    createdAt: '2023-08-15T00:00:00Z',
    updatedAt: '2024-07-13T09:15:00Z'
  },
  {
    id: 'user-ecxus-003',
    nome: 'João Marcos Santos',
    email: 'joao.santos@ecxus.com.br',
    perfil: 'tecnico_suporte',
    ativo: true,
    telefone: '(62) 3201-5003',
    ultimoLogin: '2024-07-12T17:45:00Z',
    createdAt: '2023-09-10T00:00:00Z',
    updatedAt: '2024-07-12T17:45:00Z'
  },
  {
    id: 'user-ecxus-004',
    nome: 'Maria Fernanda Costa',
    email: 'maria.costa@ecxus.com.br',
    perfil: 'tecnico_suporte',
    ativo: true,
    telefone: '(62) 3201-5004',
    ultimoLogin: '2024-07-13T07:20:00Z',
    createdAt: '2023-11-20T00:00:00Z',
    updatedAt: '2024-07-13T07:20:00Z'
  },
  {
    id: 'user-ecxus-005',
    nome: 'Rafael Pereira Lima',
    email: 'rafael.lima@ecxus.com.br',
    perfil: 'tecnico_suporte',
    ativo: true,
    telefone: '(62) 3201-5005',
    ultimoLogin: '2024-07-13T10:10:00Z',
    createdAt: '2024-01-08T00:00:00Z',
    updatedAt: '2024-07-13T10:10:00Z'
  }
]
