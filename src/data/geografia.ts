import { Pais, Estado, Cidade } from '../types'

// ===== PAÍSES =====
export const paises: Pais[] = [
  { id: 'brasil', nome: 'Brasil', codigo: 'BR' }
]

// ===== ESTADOS DO BRASIL =====
export const estados: Estado[] = [
  { id: 'br-go', nome: 'Goiás', sigla: 'GO', paisId: 'brasil' },
  { id: 'br-df', nome: 'Distrito Federal', sigla: 'DF', paisId: 'brasil' },
  { id: 'br-sp', nome: 'São Paulo', sigla: 'SP', paisId: 'brasil' },
  { id: 'br-rj', nome: 'Rio de Janeiro', sigla: 'RJ', paisId: 'brasil' },
  { id: 'br-mg', nome: 'Minas Gerais', sigla: 'MG', paisId: 'brasil' },
  { id: 'br-pr', nome: 'Paraná', sigla: 'PR', paisId: 'brasil' },
  { id: 'br-rs', nome: 'Rio Grande do Sul', sigla: 'RS', paisId: 'brasil' },
  { id: 'br-ba', nome: 'Bahia', sigla: 'BA', paisId: 'brasil' }
]

// ===== CIDADES DO BRASIL =====
export const cidades: Cidade[] = [
  // Goiás
  { id: 'cidade-br-017', nome: 'Goiânia', estadoId: 'br-go', paisId: 'brasil' },
  { id: 'cidade-br-046', nome: 'Aparecida de Goiânia', estadoId: 'br-go', paisId: 'brasil' },
  { id: 'cidade-br-anapolis', nome: 'Anápolis', estadoId: 'br-go', paisId: 'brasil' },
  
  // Distrito Federal
  { id: 'cidade-br-020', nome: 'Brasília', estadoId: 'br-df', paisId: 'brasil' },
  
  // São Paulo
  { id: 'cidade-br-024', nome: 'São Paulo', estadoId: 'br-sp', paisId: 'brasil' },
  { id: 'cidade-br-028', nome: 'Guarulhos', estadoId: 'br-sp', paisId: 'brasil' },
  { id: 'cidade-br-029', nome: 'Campinas', estadoId: 'br-sp', paisId: 'brasil' },
  
  // Rio de Janeiro
  { id: 'cidade-br-023', nome: 'Rio de Janeiro', estadoId: 'br-rj', paisId: 'brasil' },
  { id: 'cidade-br-044', nome: 'Niterói', estadoId: 'br-rj', paisId: 'brasil' },
  
  // Minas Gerais
  { id: 'cidade-br-022', nome: 'Belo Horizonte', estadoId: 'br-mg', paisId: 'brasil' },
  { id: 'cidade-br-036', nome: 'Uberlândia', estadoId: 'br-mg', paisId: 'brasil' },
  
  // Paraná
  { id: 'cidade-br-025', nome: 'Curitiba', estadoId: 'br-pr', paisId: 'brasil' },
  { id: 'cidade-br-042', nome: 'Londrina', estadoId: 'br-pr', paisId: 'brasil' },
  
  // Rio Grande do Sul
  { id: 'cidade-br-026', nome: 'Porto Alegre', estadoId: 'br-rs', paisId: 'brasil' },
  { id: 'cidade-br-045', nome: 'Caxias do Sul', estadoId: 'br-rs', paisId: 'brasil' },
  
  // Bahia
  { id: 'cidade-br-009', nome: 'Salvador', estadoId: 'br-ba', paisId: 'brasil' },
  { id: 'cidade-br-040', nome: 'Feira de Santana', estadoId: 'br-ba', paisId: 'brasil' }
]
