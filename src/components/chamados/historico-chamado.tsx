'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { 
  History, 
  User, 
  Clock, 
  Flag, 
  MessageSquare, 
  CheckCircle,
  AlertTriangle,
  Calendar
} from 'lucide-react'
import { HistoricoChamado, UsuarioEcxus } from '@/types'

interface HistoricoChamadoProps {
  historico: HistoricoChamado[]
  usuarios: UsuarioEcxus[]
  compacto?: boolean
}

export function HistoricoChamadoComponent({ 
  historico, 
  usuarios, 
  compacto = false 
}: HistoricoChamadoProps) {
  
  // Função para obter nome do usuário
  const getNomeUsuario = (usuarioId: string): string => {
    const usuario = usuarios.find(u => u.id === usuarioId)
    return usuario?.nome || 'Usuário não encontrado'
  }

  // Função para obter ícone da ação
  const getIconeAcao = (tipoAcao: string) => {
    switch (tipoAcao) {
      case 'abertura':
        return <AlertTriangle className="h-4 w-4 text-orange-500" />
      case 'status':
        return <Clock className="h-4 w-4 text-blue-500" />
      case 'atribuicao':
        return <User className="h-4 w-4 text-purple-500" />
      case 'prioridade':
        return <Flag className="h-4 w-4 text-yellow-500" />
      case 'comentario':
        return <MessageSquare className="h-4 w-4 text-green-500" />
      case 'fechamento':
        return <CheckCircle className="h-4 w-4 text-green-600" />
      default:
        return <History className="h-4 w-4 text-muted-foreground" />
    }
  }

  // Função para formatar a mudança
  const formatarMudanca = (item: HistoricoChamado): string => {
    switch (item.tipoAcao) {
      case 'abertura':
        return 'Chamado aberto'
      
      case 'status':
        return `Status alterado de "${item.statusAnterior}" para "${item.statusNovo}"`
      
      case 'atribuicao':
        if (!item.atribuidoAnterior && item.atribuidoNovo) {
          const nomeNovo = getNomeUsuario(item.atribuidoNovo)
          return `Chamado atribuído para ${nomeNovo}`
        }
        if (item.atribuidoAnterior && !item.atribuidoNovo) {
          return 'Atribuição removida'
        }
        if (item.atribuidoAnterior && item.atribuidoNovo) {
          const nomeAnterior = getNomeUsuario(item.atribuidoAnterior)
          const nomeNovo = getNomeUsuario(item.atribuidoNovo)
          return `Atribuição alterada de ${nomeAnterior} para ${nomeNovo}`
        }
        return 'Atribuição alterada'
      
      case 'prioridade':
        return `Prioridade alterada de "${item.prioridadeAnterior}" para "${item.prioridadeNova}"`
      
      case 'comentario':
        return 'Comentário adicionado'
      
      case 'fechamento':
        return 'Chamado fechado'
      
      default:
        return 'Ação não identificada'
    }
  }

  // Formatação de data
  const formatarData = (dataISO: string) => {
    const data = new Date(dataISO)
    const agora = new Date()
    const diffMs = agora.getTime() - data.getTime()
    const diffMinutos = Math.floor(diffMs / (1000 * 60))
    const diffHoras = Math.floor(diffMinutos / 60)
    const diffDias = Math.floor(diffHoras / 24)

    if (diffMinutos < 60) {
      return `${diffMinutos} min atrás`
    }
    if (diffHoras < 24) {
      return `${diffHoras}h atrás`
    }
    if (diffDias < 7) {
      return `${diffDias} dias atrás`
    }
    
    return data.toLocaleString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  // Ordenar histórico por data (mais recente primeiro)
  const historicoOrdenado = [...historico].sort((a, b) => 
    new Date(b.dataHora).getTime() - new Date(a.dataHora).getTime()
  )

  if (historicoOrdenado.length === 0) {
    return (
      <Card className={compacto ? 'p-4' : ''}>
        <CardHeader className={compacto ? 'pb-3' : ''}>
          <CardTitle className="flex items-center gap-2 text-lg">
            <History className="h-5 w-5" />
            Histórico de Mudanças
          </CardTitle>
        </CardHeader>
        <CardContent className={compacto ? 'pt-0' : ''}>
          <div className="text-center py-8">
            <History className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground">
              Nenhuma mudança registrada ainda
            </p>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className={compacto ? 'p-4' : ''}>
      <CardHeader className={compacto ? 'pb-3' : ''}>
        <CardTitle className="flex items-center gap-2 text-lg">
          <History className="h-5 w-5" />
          Histórico de Mudanças
          <Badge variant="secondary" className="ml-2">
            {historicoOrdenado.length}
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent className={compacto ? 'pt-0' : ''}>
        <div className="space-y-4">
          {historicoOrdenado.map((item, index) => (
            <div 
              key={item.id} 
              className={`flex gap-3 ${index !== historicoOrdenado.length - 1 ? 'pb-4 border-b border-border' : ''}`}
            >
              {/* Ícone da ação */}
              <div className="flex-shrink-0 mt-1">
                {getIconeAcao(item.tipoAcao)}
              </div>
              
              {/* Conteúdo */}
              <div className="flex-1 space-y-1">
                
                {/* Descrição da mudança */}
                <p className="text-sm font-medium">
                  {formatarMudanca(item)}
                </p>
                
                {/* Observações (se houver) */}
                {item.observacoes && (
                  <p className="text-sm text-muted-foreground bg-muted/50 p-2 rounded">
                    &ldquo;{item.observacoes}&rdquo;
                  </p>
                )}
                
                {/* Informações do usuário e data */}
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <User className="h-3 w-3" />
                  <span>{getNomeUsuario(item.usuarioId)}</span>
                  <span>•</span>
                  <Calendar className="h-3 w-3" />
                  <span>{formatarData(item.dataHora)}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

// Hook para criar entradas de histórico
export function criarEntradaHistorico(dados: {
  chamadoId: string
  usuarioId: string
  tipoAcao: 'abertura' | 'status' | 'atribuicao' | 'prioridade' | 'comentario' | 'fechamento'
  observacoes: string
  statusAnterior?: string
  statusNovo?: string
  atribuidoAnterior?: string
  atribuidoNovo?: string
  prioridadeAnterior?: string
  prioridadeNova?: string
}): HistoricoChamado {
  return {
    id: `hist-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    chamadoId: dados.chamadoId,
    usuarioId: dados.usuarioId,
    statusAnterior: dados.statusAnterior,
    statusNovo: dados.statusNovo,
    atribuidoAnterior: dados.atribuidoAnterior,
    atribuidoNovo: dados.atribuidoNovo,
    prioridadeAnterior: dados.prioridadeAnterior,
    prioridadeNova: dados.prioridadeNova,
    observacoes: dados.observacoes,
    tipoAcao: dados.tipoAcao,
    dataHora: new Date().toISOString(),
    createdAt: new Date().toISOString(),
    createdBy: dados.usuarioId
  }
}

// Exemplos de uso do histórico (para implementação futura)
export const exemploHistorico: HistoricoChamado[] = [
  {
    id: 'hist-001',
    chamadoId: 'chamado-001',
    usuarioId: 'user-ecxus-002',
    statusAnterior: 'aberto',
    statusNovo: 'em_andamento',
    observacoes: 'Iniciando análise do problema',
    tipoAcao: 'status',
    dataHora: '2024-07-13T09:30:00Z',
    createdAt: '2024-07-13T09:30:00Z',
    createdBy: 'user-ecxus-002'
  },
  {
    id: 'hist-002',
    chamadoId: 'chamado-001',
    usuarioId: 'user-ecxus-001',
    atribuidoNovo: 'user-ecxus-002',
    observacoes: 'Atribuindo para técnico especializado',
    tipoAcao: 'atribuicao',
    dataHora: '2024-07-13T08:45:00Z',
    createdAt: '2024-07-13T08:45:00Z',
    createdBy: 'user-ecxus-001'
  },
  {
    id: 'hist-003',
    chamadoId: 'chamado-001',
    usuarioId: 'user-ecxus-002',
    observacoes: 'Chamado registrado no sistema',
    tipoAcao: 'abertura',
    dataHora: '2024-07-13T08:30:00Z',
    createdAt: '2024-07-13T08:30:00Z',
    createdBy: 'user-ecxus-002'
  }
]
