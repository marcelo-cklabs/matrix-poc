// Componentes do sistema de chamados
export { HistoricoChamadoComponent, criarEntradaHistorico } from './historico-chamado'
export { ChamadosResumo, useChamadosResumo } from './chamados-resumo'

// Re-export dos hooks
export { 
  useChamados, 
  useFiltrosChamados, 
  useEstatisticasChamados, 
  useValidacoesChamados 
} from '../../hooks/useChamados'
