'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { 
  AlertTriangle, 
  Clock, 
  CheckCircle, 
  User,
  ArrowRight,
  Phone
} from 'lucide-react'
import { Chamado, EstatisticasChamados } from '@/types'
import Link from 'next/link'

interface ChamadosResumoProps {
  estatisticas: EstatisticasChamados
  chamadosRecentes?: Chamado[]
  compacto?: boolean
}

export function ChamadosResumo({ 
  estatisticas, 
  chamadosRecentes = [], 
  compacto = false 
}: ChamadosResumoProps) {
  
  // Configurações de status
  const getStatusConfig = (total: number, type: 'danger' | 'warning' | 'success' | 'info') => {
    const configs = {
      danger: { color: 'text-red-600', bgColor: 'bg-red-50', iconColor: 'text-red-500' },
      warning: { color: 'text-orange-600', bgColor: 'bg-orange-50', iconColor: 'text-orange-500' },
      success: { color: 'text-green-600', bgColor: 'bg-green-50', iconColor: 'text-green-500' },
      info: { color: 'text-blue-600', bgColor: 'bg-blue-50', iconColor: 'text-blue-500' }
    }
    return { ...configs[type], total }
  }

  const cards = [
    {
      ...getStatusConfig(estatisticas.chamadosAbertos, 'danger'),
      icon: AlertTriangle,
      label: 'Abertos',
      href: '/chamados?status=aberto'
    },
    {
      ...getStatusConfig(estatisticas.chamadosEmAndamento, 'warning'),
      icon: Clock,
      label: 'Em Andamento',
      href: '/chamados?status=em_andamento'
    },
    {
      ...getStatusConfig(estatisticas.chamadosResolvidos, 'info'),
      icon: CheckCircle,
      label: 'Resolvidos',
      href: '/chamados?status=resolvido'
    },
    {
      ...getStatusConfig(estatisticas.chamadosFechados, 'success'),
      icon: CheckCircle,
      label: 'Fechados',
      href: '/chamados?status=fechado'
    }
  ]

  if (compacto) {
    return (
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center justify-between text-lg">
            <div className="flex items-center gap-2">
              <Phone className="h-5 w-5" />
              Chamados
            </div>
            <Link href="/chamados">
              <Button variant="ghost" size="sm">
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-0">
          <div className="grid grid-cols-2 gap-3">
            {cards.slice(0, 4).map((card, index) => {
              const Icon = card.icon
              return (
                <Link key={index} href={card.href}>
                  <div className="p-3 rounded-lg hover:bg-muted/50 transition-colors">
                    <div className="flex items-center gap-2">
                      <Icon className={`h-4 w-4 ${card.iconColor}`} />
                      <span className="text-sm font-medium">{card.label}</span>
                    </div>
                    <p className={`text-lg font-bold ${card.color}`}>
                      {card.total}
                    </p>
                  </div>
                </Link>
              )
            })}
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-6">
      
      {/* Cards de Estatísticas */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {cards.map((card, index) => {
          const Icon = card.icon
          return (
            <Link key={index} href={card.href}>
              <Card className="hover:shadow-md transition-shadow cursor-pointer">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">{card.label}</p>
                      <p className={`text-2xl font-bold ${card.color}`}>
                        {card.total}
                      </p>
                    </div>
                    <div className={`p-2 rounded-lg ${card.bgColor}`}>
                      <Icon className={`h-6 w-6 ${card.iconColor}`} />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          )
        })}
      </div>

      {/* Métricas Adicionais */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        
        {/* Tempo Médio de Resolução */}
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Tempo Médio</p>
                <p className="text-lg font-bold">
                  {estatisticas.tempoMedioResolucao.toFixed(1)}h
                </p>
              </div>
              <Clock className="h-6 w-6 text-blue-500" />
            </div>
          </CardContent>
        </Card>

        {/* Por Categoria */}
        <Card>
          <CardContent className="p-4">
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">Por Categoria</p>
              <div className="flex justify-between text-sm">
                <span>Hardware:</span>
                <Badge variant="outline">{estatisticas.hardware}</Badge>
              </div>
              <div className="flex justify-between text-sm">
                <span>Software:</span>
                <Badge variant="outline">{estatisticas.software}</Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Por Prioridade */}
        <Card>
          <CardContent className="p-4">
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">Por Prioridade</p>
              <div className="space-y-1">
                <div className="flex justify-between items-center text-sm">
                  <span>Crítica:</span>
                  <Badge variant="destructive" className="text-xs">
                    {estatisticas.critica}
                  </Badge>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span>Alta:</span>
                  <Badge variant="secondary" className="text-xs">
                    {estatisticas.alta}
                  </Badge>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Chamados Recentes */}
      {chamadosRecentes.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>Chamados Recentes</span>
              <Link href="/chamados">
                <Button variant="ghost" size="sm">
                  Ver Todos
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              </Link>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {chamadosRecentes.slice(0, 5).map((chamado) => (
                <Link 
                  key={chamado.id} 
                  href={`/chamados/${chamado.id}`}
                  className="block"
                >
                  <div className="flex items-center justify-between p-3 rounded-lg hover:bg-muted/50 transition-colors">
                    <div className="flex-1">
                      <h4 className="font-medium text-sm">{chamado.titulo}</h4>
                      <p className="text-xs text-muted-foreground">
                        {chamado.nomeContato} • {new Date(chamado.dataAbertura).toLocaleDateString('pt-BR')}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge 
                        variant={
                          chamado.prioridade === 'critica' ? 'destructive' :
                          chamado.prioridade === 'alta' ? 'secondary' :
                          'outline'
                        }
                        className="text-xs"
                      >
                        {chamado.prioridade.charAt(0).toUpperCase() + chamado.prioridade.slice(1)}
                      </Badge>
                      <Badge variant="outline" className="text-xs">
                        {chamado.status === 'aberto' && 'Aberto'}
                        {chamado.status === 'em_andamento' && 'Em Andamento'}
                        {chamado.status === 'resolvido' && 'Resolvido'}
                        {chamado.status === 'fechado' && 'Fechado'}
                      </Badge>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Ações Rápidas */}
      <Card>
        <CardHeader>
          <CardTitle>Ações Rápidas</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <Link href="/chamados/novo">
              <Button className="w-full">
                <AlertTriangle className="h-4 w-4 mr-2" />
                Novo Chamado
              </Button>
            </Link>
            <Link href="/chamados?status=aberto">
              <Button variant="outline" className="w-full">
                <Clock className="h-4 w-4 mr-2" />
                Ver Abertos
              </Button>
            </Link>
            <Link href="/chamados">
              <Button variant="outline" className="w-full">
                <Phone className="h-4 w-4 mr-2" />
                Todos os Chamados
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

// Hook para obter resumo de chamados
export function useChamadosResumo(chamados: Chamado[]) {
  // Filtrar chamados recentes (últimos 7 dias)
  const chamadosRecentes = chamados
    .filter(c => {
      const dataAbertura = new Date(c.dataAbertura)
      const agora = new Date()
      const diffDias = (agora.getTime() - dataAbertura.getTime()) / (1000 * 60 * 60 * 24)
      return diffDias <= 7
    })
    .sort((a, b) => new Date(b.dataAbertura).getTime() - new Date(a.dataAbertura).getTime())

  return {
    chamadosRecentes
  }
}
