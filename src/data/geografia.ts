import { Pais, Estado, Cidade } from '../types'

// ===== PAÍSES =====
export const paises: Pais[] = [
  { id: 'brasil', nome: 'Brasil', codigo: 'BR' },
  { id: 'argentina', nome: 'Argentina', codigo: 'AR' },
  { id: 'uruguai', nome: 'Uruguai', codigo: 'UY' },
  { id: 'paraguai', nome: 'Paraguai', codigo: 'PY' },
  { id: 'equador', nome: 'Equador', codigo: 'EC' }
]

// ===== ESTADOS/PROVÍNCIAS =====
export const estados: Estado[] = [
  // BRASIL
  { id: 'br-go', nome: 'Goiás', sigla: 'GO', paisId: 'brasil' },
  { id: 'br-df', nome: 'Distrito Federal', sigla: 'DF', paisId: 'brasil' },
  { id: 'br-sp', nome: 'São Paulo', sigla: 'SP', paisId: 'brasil' },
  { id: 'br-rj', nome: 'Rio de Janeiro', sigla: 'RJ', paisId: 'brasil' },
  { id: 'br-mg', nome: 'Minas Gerais', sigla: 'MG', paisId: 'brasil' },
  { id: 'br-pr', nome: 'Paraná', sigla: 'PR', paisId: 'brasil' },
  { id: 'br-rs', nome: 'Rio Grande do Sul', sigla: 'RS', paisId: 'brasil' },
  { id: 'br-sc', nome: 'Santa Catarina', sigla: 'SC', paisId: 'brasil' },
  { id: 'br-ba', nome: 'Bahia', sigla: 'BA', paisId: 'brasil' },
  { id: 'br-ce', nome: 'Ceará', sigla: 'CE', paisId: 'brasil' },
  { id: 'br-pe', nome: 'Pernambuco', sigla: 'PE', paisId: 'brasil' },
  
  // ARGENTINA (principais províncias)
  { id: 'ar-ba', nome: 'Buenos Aires', sigla: 'BA', paisId: 'argentina' },
  { id: 'ar-cf', nome: 'Ciudad Autónoma de Buenos Aires', sigla: 'CABA', paisId: 'argentina' },
  { id: 'ar-cb', nome: 'Córdoba', sigla: 'CB', paisId: 'argentina' },
  { id: 'ar-sf', nome: 'Santa Fe', sigla: 'SF', paisId: 'argentina' },
  { id: 'ar-me', nome: 'Mendoza', sigla: 'ME', paisId: 'argentina' },
  { id: 'ar-tu', nome: 'Tucumán', sigla: 'TU', paisId: 'argentina' },
  
  // URUGUAI (principais departamentos)
  { id: 'uy-mo', nome: 'Montevideo', sigla: 'MO', paisId: 'uruguai' },
  { id: 'uy-ca', nome: 'Canelones', sigla: 'CA', paisId: 'uruguai' },
  { id: 'uy-ma', nome: 'Maldonado', sigla: 'MA', paisId: 'uruguai' },
  { id: 'uy-pa', nome: 'Paysandú', sigla: 'PA', paisId: 'uruguai' },
  { id: 'uy-sa', nome: 'Salto', sigla: 'SA', paisId: 'uruguai' },
  
  // PARAGUAI (principais departamentos)
  { id: 'py-asuncion', nome: 'Asunción', sigla: 'ASU', paisId: 'paraguai' },
  { id: 'py-11', nome: 'Central', sigla: '11', paisId: 'paraguai' },
  { id: 'py-10', nome: 'Alto Paraná', sigla: '10', paisId: 'paraguai' },
  { id: 'py-7', nome: 'Itapúa', sigla: '7', paisId: 'paraguai' },
  { id: 'py-1', nome: 'Concepción', sigla: '1', paisId: 'paraguai' },
  
  // EQUADOR (principais províncias)
  { id: 'ec-p', nome: 'Pichincha', sigla: 'P', paisId: 'equador' },
  { id: 'ec-g', nome: 'Guayas', sigla: 'G', paisId: 'equador' },
  { id: 'ec-a', nome: 'Azuay', sigla: 'A', paisId: 'equador' },
  { id: 'ec-m', nome: 'Manabí', sigla: 'M', paisId: 'equador' },
  { id: 'ec-e', nome: 'Esmeraldas', sigla: 'E', paisId: 'equador' }
]

// ===== CIDADES =====
export const cidades: Cidade[] = [
  // BRASIL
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
  { id: 'cidade-br-030', nome: 'São Bernardo do Campo', estadoId: 'br-sp', paisId: 'brasil' },
  
  // Rio de Janeiro
  { id: 'cidade-br-023', nome: 'Rio de Janeiro', estadoId: 'br-rj', paisId: 'brasil' },
  { id: 'cidade-br-044', nome: 'Niterói', estadoId: 'br-rj', paisId: 'brasil' },
  { id: 'cidade-br-031', nome: 'Nova Iguaçu', estadoId: 'br-rj', paisId: 'brasil' },
  
  // Minas Gerais
  { id: 'cidade-br-022', nome: 'Belo Horizonte', estadoId: 'br-mg', paisId: 'brasil' },
  { id: 'cidade-br-036', nome: 'Uberlândia', estadoId: 'br-mg', paisId: 'brasil' },
  { id: 'cidade-br-037', nome: 'Contagem', estadoId: 'br-mg', paisId: 'brasil' },
  
  // Paraná
  { id: 'cidade-br-025', nome: 'Curitiba', estadoId: 'br-pr', paisId: 'brasil' },
  { id: 'cidade-br-042', nome: 'Londrina', estadoId: 'br-pr', paisId: 'brasil' },
  
  // Rio Grande do Sul
  { id: 'cidade-br-026', nome: 'Porto Alegre', estadoId: 'br-rs', paisId: 'brasil' },
  { id: 'cidade-br-045', nome: 'Caxias do Sul', estadoId: 'br-rs', paisId: 'brasil' },
  
  // Santa Catarina
  { id: 'cidade-br-027', nome: 'Florianópolis', estadoId: 'br-sc', paisId: 'brasil' },
  { id: 'cidade-br-041', nome: 'Joinville', estadoId: 'br-sc', paisId: 'brasil' },
  
  // Bahia
  { id: 'cidade-br-009', nome: 'Salvador', estadoId: 'br-ba', paisId: 'brasil' },
  { id: 'cidade-br-040', nome: 'Feira de Santana', estadoId: 'br-ba', paisId: 'brasil' },
  
  // Ceará
  { id: 'cidade-br-010', nome: 'Fortaleza', estadoId: 'br-ce', paisId: 'brasil' },
  
  // Pernambuco
  { id: 'cidade-br-013', nome: 'Recife', estadoId: 'br-pe', paisId: 'brasil' },
  
  // ARGENTINA
  // Buenos Aires
  { id: 'cidade-ar-001', nome: 'La Plata', estadoId: 'ar-ba', paisId: 'argentina' },
  { id: 'cidade-ar-002', nome: 'Mar del Plata', estadoId: 'ar-ba', paisId: 'argentina' },
  
  // Ciudad Autónoma de Buenos Aires
  { id: 'cidade-ar-047', nome: 'Buenos Aires', estadoId: 'ar-cf', paisId: 'argentina' },
  { id: 'cidade-ar-048', nome: 'Puerto Madero', estadoId: 'ar-cf', paisId: 'argentina' },
  
  // Córdoba
  { id: 'cidade-ar-009', nome: 'Córdoba', estadoId: 'ar-cb', paisId: 'argentina' },
  { id: 'cidade-ar-010', nome: 'Río Cuarto', estadoId: 'ar-cb', paisId: 'argentina' },
  
  // Santa Fe
  { id: 'cidade-ar-039', nome: 'Santa Fe', estadoId: 'ar-sf', paisId: 'argentina' },
  { id: 'cidade-ar-040', nome: 'Rosario', estadoId: 'ar-sf', paisId: 'argentina' },
  
  // Mendoza
  { id: 'cidade-ar-023', nome: 'Mendoza', estadoId: 'ar-me', paisId: 'argentina' },
  { id: 'cidade-ar-024', nome: 'San Rafael', estadoId: 'ar-me', paisId: 'argentina' },
  
  // Tucumán
  { id: 'cidade-ar-045', nome: 'San Miguel de Tucumán', estadoId: 'ar-tu', paisId: 'argentina' },
  { id: 'cidade-ar-046', nome: 'Tafí Viejo', estadoId: 'ar-tu', paisId: 'argentina' },
  
  // URUGUAI
  // Montevideo
  { id: 'cidade-uy-019', nome: 'Montevideo', estadoId: 'uy-mo', paisId: 'uruguai' },
  { id: 'cidade-uy-020', nome: 'Carrasco', estadoId: 'uy-mo', paisId: 'uruguai' },
  
  // Canelones
  { id: 'cidade-uy-003', nome: 'Canelones', estadoId: 'uy-ca', paisId: 'uruguai' },
  { id: 'cidade-uy-004', nome: 'Las Piedras', estadoId: 'uy-ca', paisId: 'uruguai' },
  
  // Maldonado
  { id: 'cidade-uy-017', nome: 'Maldonado', estadoId: 'uy-ma', paisId: 'uruguai' },
  { id: 'cidade-uy-018', nome: 'Punta del Este', estadoId: 'uy-ma', paisId: 'uruguai' },
  
  // Paysandú
  { id: 'cidade-uy-021', nome: 'Paysandú', estadoId: 'uy-pa', paisId: 'uruguai' },
  { id: 'cidade-uy-022', nome: 'Guichón', estadoId: 'uy-pa', paisId: 'uruguai' },
  
  // Salto
  { id: 'cidade-uy-029', nome: 'Salto', estadoId: 'uy-sa', paisId: 'uruguai' },
  { id: 'cidade-uy-030', nome: 'Constitución', estadoId: 'uy-sa', paisId: 'uruguai' },
  
  // PARAGUAI
  // Asunción
  { id: 'cidade-py-035', nome: 'Asunción', estadoId: 'py-asuncion', paisId: 'paraguai' },
  { id: 'cidade-py-036', nome: 'Fernando de la Mora', estadoId: 'py-asuncion', paisId: 'paraguai' },
  
  // Central
  { id: 'cidade-py-015', nome: 'Areguá', estadoId: 'py-11', paisId: 'paraguai' },
  { id: 'cidade-py-016', nome: 'San Lorenzo', estadoId: 'py-11', paisId: 'paraguai' },
  
  // Alto Paraná
  { id: 'cidade-py-003', nome: 'Ciudad del Este', estadoId: 'py-10', paisId: 'paraguai' },
  { id: 'cidade-py-004', nome: 'Hernandarias', estadoId: 'py-10', paisId: 'paraguai' },
  
  // Itapúa
  { id: 'cidade-py-023', nome: 'Encarnación', estadoId: 'py-7', paisId: 'paraguai' },
  { id: 'cidade-py-024', nome: 'Hohenau', estadoId: 'py-7', paisId: 'paraguai' },
  
  // Concepción
  { id: 'cidade-py-017', nome: 'Concepción', estadoId: 'py-1', paisId: 'paraguai' },
  { id: 'cidade-py-018', nome: 'Belén', estadoId: 'py-1', paisId: 'paraguai' },
  
  // EQUADOR
  // Pichincha
  { id: 'cidade-ec-037', nome: 'Quito', estadoId: 'ec-p', paisId: 'equador' },
  { id: 'cidade-ec-038', nome: 'Cayambe', estadoId: 'ec-p', paisId: 'equador' },
  
  // Guayas
  { id: 'cidade-ec-019', nome: 'Guayaquil', estadoId: 'ec-g', paisId: 'equador' },
  { id: 'cidade-ec-020', nome: 'Durán', estadoId: 'ec-g', paisId: 'equador' },
  
  // Azuay
  { id: 'cidade-ec-001', nome: 'Cuenca', estadoId: 'ec-a', paisId: 'equador' },
  { id: 'cidade-ec-002', nome: 'Gualaceo', estadoId: 'ec-a', paisId: 'equador' },
  
  // Manabí
  { id: 'cidade-ec-027', nome: 'Portoviejo', estadoId: 'ec-m', paisId: 'equador' },
  { id: 'cidade-ec-028', nome: 'Manta', estadoId: 'ec-m', paisId: 'equador' },
  
  // Esmeraldas
  { id: 'cidade-ec-015', nome: 'Esmeraldas', estadoId: 'ec-e', paisId: 'equador' },
  { id: 'cidade-ec-016', nome: 'Atacames', estadoId: 'ec-e', paisId: 'equador' }
]

// ===== HELPERS =====

export const getEstadosPorPais = (paisId: string): Estado[] => {
  return estados.filter(estado => estado.paisId === paisId)
}

export const getCidadesPorEstado = (estadoId: string): Cidade[] => {
  return cidades.filter(cidade => cidade.estadoId === estadoId)
}

export const getCidadesPorPais = (paisId: string): Cidade[] => {
  return cidades.filter(cidade => cidade.paisId === paisId)
}

export const getPaisPorId = (paisId: string): Pais | undefined => {
  return paises.find(pais => pais.id === paisId)
}

export const getEstadoPorId = (estadoId: string): Estado | undefined => {
  return estados.find(estado => estado.id === estadoId)
}

export const getCidadePorId = (cidadeId: string): Cidade | undefined => {
  return cidades.find(cidade => cidade.id === cidadeId)
}

// ===== FORMATAÇÃO DE CEP/CÓDIGO POSTAL =====

export const formatarCodigoPostal = (valor: string, paisId: string): string => {
  const numeros = valor.replace(/\D/g, '')
  
  switch (paisId) {
    case 'brasil':
      // Formato: XXXXX-XXX
      if (numeros.length <= 8) {
        return numeros.replace(/^(\d{5})(\d{3})$/, '$1-$2')
      }
      break
    case 'argentina':
      // Formato: XXXX
      return numeros.substring(0, 4)
    case 'uruguai':
      // Formato: XXXXX
      return numeros.substring(0, 5)
    case 'paraguai':
      // Formato: XXXX
      return numeros.substring(0, 4)
    case 'equador':
      // Formato: XXXXXX
      return numeros.substring(0, 6)
  }
  
  return valor
}

export const validarCodigoPostal = (valor: string, paisId: string): boolean => {
  const numeros = valor.replace(/\D/g, '')
  
  switch (paisId) {
    case 'brasil':
      return /^\d{5}-\d{3}$/.test(valor)
    case 'argentina':
      return /^\d{4}$/.test(numeros)
    case 'uruguai':
      return /^\d{5}$/.test(numeros)
    case 'paraguai':
      return /^\d{4}$/.test(numeros)
    case 'equador':
      return /^\d{6}$/.test(numeros)
    default:
      return false
  }
}

export const getPlaceholderCodigoPostal = (paisId: string): string => {
  switch (paisId) {
    case 'brasil':
      return 'XXXXX-XXX'
    case 'argentina':
      return 'XXXX'
    case 'uruguai':
      return 'XXXXX'
    case 'paraguai':
      return 'XXXX'
    case 'equador':
      return 'XXXXXX'
    default:
      return 'Código postal'
  }
}

export const getLabelCodigoPostal = (paisId: string): string => {
  switch (paisId) {
    case 'brasil':
      return 'CEP'
    case 'argentina':
    case 'uruguai':
    case 'paraguai':
    case 'equador':
      return 'Código Postal'
    default:
      return 'Código Postal'
  }
}