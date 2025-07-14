'use client'

import { Card, CardContent, CardHeader, CardTitle } from '../ui/card'
import { Badge } from '../ui/badge'
import { 
  Clock, 
  Ticket, 
  CheckCircle, 
  AlertTriangle, 
  TrendingUp, 
  TrendingDown,
  User,
  Users
} from 'lucide-react'
import { useState, useEffect } from 'react'

interface MetricaSuporteProps {
  titulo: string
  valor: string | number
  descricao: string
  icone: React.ComponentType<{ className?: string }>
  tendencia?: {
    valor: number
    periodo: string
    tipo: 'up' | 'down' | 'neutral'
  }
  categoria?: 'critico' | 'atencao' | 'normal' | 'bom'
  detalhes?: string[]
}

export function MetricaSuporte({
  titulo,
  valor,
  descricao,
  icone: Icon,
  tendencia,
  categoria = 'normal',
  detalhes = []
}: MetricaSuporteProps) {
  
  const getCategoriaStyles = () => {
    switch (categoria) {
      case 'critico':
        return 'border-l-4 border-l-destructive bg-destructive/5'
      case 'atencao':
        return 'border-l-4 border-l-yellow-500 bg-yellow-500/5'
      case 'bom':
        return 'border-l-4 border-l-green-500 bg-green-500/5'
      default:
        return 'border-l-4 border-l-primary bg-primary/5'
    }
  }

  const getIconColor = () => {
    switch (categoria) {
      case 'critico': return 'text-destructive'
      case 'atencao': return 'text-yellow-500'
      case 'bom': return 'text-green-500'
      default: return 'text-primary'
    }
  }

  const getTendenciaIcon = () => {
    if (!tendencia) return null
    if (tendencia.tipo === 'up') return <TrendingUp className="h-3 w-3 text-green-500" />
    if (tendencia.tipo === 'down') return <TrendingDown className="h-3 w-3 text-red-500" />
    return null
  }

  return (
    <Card className={`hover:shadow-md transition-all duration-200 ${getCategoriaStyles()}`}>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">
          {titulo}
        </CardTitle>
        <Icon className={`h-4 w-4 ${getIconColor()}`} />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold mb-1">{valor}</div>
        <p className="text-xs text-muted-foreground mb-2">
          {descricao}
        </p>
        
        {/* Tendência */}
        {tendencia && (
          <div className="flex items-center gap-1 text-xs">
            {getTendenciaIcon()}
            <span className={tendencia.tipo === 'up' ? 'text-green-500' : 'text-red-500'}>
              {tendencia.valor > 0 ? '+' : ''}{tendencia.valor}%
            </span>
            <span className="text-muted-foreground">
              {tendencia.periodo}
            </span>
          </div>
        )}

        {/* Detalhes adicionais */}
        {detalhes.length > 0 && (
          <div className="mt-2 space-y-1">
            {detalhes.map((detalhe, index) => (
              <div key={index} className="text-xs text-muted-foreground">
                • {detalhe}
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}

// Componente principal para as métricas de suporte
interface MetricasSuporteProps {
  dados: {
    chamadosAbertos: number
    chamadosEmAndamento: number
    chamadosResolvidos: number
    tempoMedioResolucao: number
    chamadosPorUsuario: { usuarioId: string; nome: string; total: number }[]
    distribuicaoPrioridade: { critica: number; alta: number; media: number; baixa: number }
  }
}

export function MetricasSuporte({ dados }: MetricasSuporteProps) {
  const totalChamados = dados.chamadosAbertos + dados.chamadosEmAndamento + dados.chamadosResolvidos
  const totalCriticosAltos = dados.distribuicaoPrioridade.critica + dados.distribuicaoPrioridade.alta
  
  // Calcular tendências (simuladas)
  const [tendencias, setTendencias] = useState({
    chamadosAbertos: { valor: -12, periodo: 'esta semana', tipo: 'down' as const },
    emAndamento: { valor: 8, periodo: 'esta semana', tipo: 'up' as const },
    tempoMedio: { valor: -15, periodo: 'este mês', tipo: 'down' as const },
    resolvidos: { valor: 25, periodo: 'esta semana', tipo: 'up' as const }
  })

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      
      {/* Chamados Abertos */}
      <MetricaSuporte
        titulo="Chamados Abertos"
        valor={dados.chamadosAbertos}
        descricao="Aguardando atendimento"
        icone={Ticket}
        categoria={dados.chamadosAbertos > 10 ? 'atencao' : 'normal'}
        tendencia={tendencias.chamadosAbertos}
        detalhes={[
          `${totalCriticosAltos} são críticos/altos`,
          `${Math.round((dados.chamadosAbertos / totalChamados) * 100)}% do total`
        ]}
      />

      {/* Em Andamento */}
      <MetricaSuporte
        titulo="Em Andamento"
        valor={dados.chamadosEmAndamento}
        descricao="Sendo trabalhados agora"
        icone={Clock}
        categoria="normal"
        tendencia={tendencias.emAndamento}
        detalhes={[
          `${dados.chamadosPorUsuario.length} técnicos trabalhando`,
          'Distribuído pela equipe'
        ]}
      />

      {/* Resolvidos */}
      <MetricaSuporte
        titulo="Resolvidos Hoje"
        valor={dados.chamadosResolvidos}
        descricao="Aguardando fechamento"
        icone={CheckCircle}
        categoria="bom"
        tendencia={tendencias.resolvidos}
        detalhes={[
          'Necessitam validação',
          'Podem ser fechados'
        ]}
      />

      {/* Tempo Médio */}
      <MetricaSuporte
        titulo="Tempo Médio"
        valor={`${dados.tempoMedioResolucao}h`}
        descricao="Para resolução"
        icone={TrendingUp}
        categoria={dados.tempoMedioResolucao > 12 ? 'atencao' : 'bom'}
        tendencia={tendencias.tempoMedio}
        detalhes={[
          'Meta: 8h ou menos',
          'Medido por fechamento'
        ]}
      />
    </div>
  )
}

// Cards adicionais para insights específicos
export function InsightsSuporte({ dados }: MetricasSuporteProps) {
  const melhorTecnico = dados.chamadosPorUsuario.reduce((prev, current) => 
    prev.total > current.total ? prev : current
  )

  const distribuicaoTotal = Object.values(dados.distribuicaoPrioridade).reduce((a, b) => a + b, 0)
  
  // Calcular total de chamados no escopo correto
  const totalChamados = dados.chamadosAbertos + dados.chamadosEmAndamento + dados.chamadosResolvidos

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      
      {/* Técnico Destaque */}
      <Card className="border-l-4 border-l-yellow-500 bg-yellow-500/5">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">
            Técnico Destaque
          </CardTitle>
          <User className="h-4 w-4 text-yellow-500" />
        </CardHeader>
        <CardContent>
          <div className="text-lg font-bold mb-1">{melhorTecnico.nome}</div>
          <p className="text-xs text-muted-foreground mb-2">
            {melhorTecnico.total} chamados resolvidos
          </p>
          <Badge variant="secondary" className="text-xs">
            Top Performer
          </Badge>
        </CardContent>
      </Card>

      {/* Distribuição de Prioridade */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">
            Prioridades Ativas
          </CardTitle>
          <AlertTriangle className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <div className="flex justify-between text-xs">
              <span className="text-red-500">Crítica</span>
              <span>{dados.distribuicaoPrioridade.critica}</span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-orange-500">Alta</span>
              <span>{dados.distribuicaoPrioridade.alta}</span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-yellow-500">Média</span>
              <span>{dados.distribuicaoPrioridade.media}</span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-green-500">Baixa</span>
              <span>{dados.distribuicaoPrioridade.baixa}</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Carga de Trabalho */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">
            Carga da Equipe
          </CardTitle>
          <Users className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-lg font-bold mb-1">
            {dados.chamadosPorUsuario.length} técnicos
          </div>
          <p className="text-xs text-muted-foreground mb-2">
            Média de {Math.round(totalChamados / dados.chamadosPorUsuario.length)} chamados/pessoa
          </p>
          <div className="space-y-1">
            {dados.chamadosPorUsuario.slice(0, 3).map((usuario, index) => (
              <div key={usuario.usuarioId} className="flex justify-between text-xs">
                <span className="truncate">{usuario.nome.split(' ')[0]}</span>
                <span>{usuario.total}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
