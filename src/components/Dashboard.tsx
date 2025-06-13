'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card'
import { EmpresasChamadosChart } from './charts/EmpresasChamadosChart'
import { EmpresasPaineisChart } from './charts/EmpresasPaineisChart'
import { useDashboardData } from '../hooks/useDashboardData'
import { AlertTriangle, Monitor, Ticket, TrendingUp } from 'lucide-react'

export function Dashboard() {
  const { stats, loading } = useDashboardData()
  const [dashboardData, setDashboardData] = useState<any>(null)

  // Carregar dados adicionais do dashboard via API SQLite (CORRIGIDO)
  useEffect(() => {
    fetch('/api/dashboard')
      .then(res => res.json())
      .then(data => {
        // Adaptar estrutura para compatibilidade
        const adaptedData = {
          metricas: {
            totalEquipamentos: data.totalEquipamentos || 0,
            taxaAssociacao: data.taxaAssociacao || 0
          },
          atividadesRecentes: data.atividadesRecentes || []
        }
        setDashboardData(adaptedData)
      })
      .catch(console.error)
  }, [])

  if (loading) {
    return (
      <div className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {[...Array(4)].map((_, i) => (
            <Card key={i} className="animate-pulse">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <div className="h-4 bg-muted rounded w-1/2" />
                <div className="h-4 w-4 bg-muted rounded" />
              </CardHeader>
              <CardContent>
                <div className="h-8 bg-muted rounded w-1/3 mb-2" />
                <div className="h-3 bg-muted rounded w-2/3" />
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    )
  }

  if (!stats) return null

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
        <p className="text-muted-foreground">
          Visão geral do sistema Matrix (dados do SQLite)
        </p>
      </div>

      {/* Cards de métricas */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Chamados Abertos
            </CardTitle>
            <Ticket className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalChamadosAbertos}</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-destructive">+2</span> desde ontem
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Painéis Não Associados
            </CardTitle>
            <AlertTriangle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalPaineisNaoAssociados}</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-destructive">-3</span> desde a última semana
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Total de Equipamentos
            </CardTitle>
            <Monitor className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {dashboardData?.metricas?.totalEquipamentos || '...'}
            </div>
            <p className="text-xs text-muted-foreground">
              <span className="text-accent">+5</span> este mês
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Taxa de Associação
            </CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {dashboardData?.metricas?.taxaAssociacao ? `${dashboardData.metricas.taxaAssociacao}%` : '...'}
            </div>
            <p className="text-xs text-muted-foreground">
              <span className="text-accent">+12%</span> desde o último mês
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Gráficos */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Clientes com Chamados Abertos</CardTitle>
            <CardDescription>
              Ranking dos clientes por quantidade de chamados pendentes
            </CardDescription>
          </CardHeader>
          <CardContent>
            <EmpresasChamadosChart data={stats.clientesComChamados} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Distribuição de Painéis Não Associados</CardTitle>
            <CardDescription>
              Equipamentos que ainda precisam ser associados a suítes
            </CardDescription>
          </CardHeader>
          <CardContent>
            <EmpresasPaineisChart data={stats.clientesComPaineisNaoAssociados} />
          </CardContent>
        </Card>
      </div>

      {/* Tabela de atividades recentes */}
      <Card>
        <CardHeader>
          <CardTitle>Atividades Recentes</CardTitle>
          <CardDescription>
            Últimas ações realizadas no sistema (simulado)
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {(dashboardData?.atividadesRecentes || generateMockActivities()).map((activity: any, index: number) => {
              // Função para formatar timestamp
              const formatTime = (timestamp: string) => {
                const now = new Date()
                const activityTime = new Date(timestamp)
                const diffHours = Math.floor((now.getTime() - activityTime.getTime()) / (1000 * 60 * 60))
                
                if (diffHours < 1) return 'Agora'
                if (diffHours < 24) return `${diffHours}h atrás`
                const diffDays = Math.floor(diffHours / 24)
                return `${diffDays}d atrás`
              }

              return (
                <div key={activity.id || index} className="flex items-center space-x-4 p-3 rounded-lg hover:bg-muted/50 transition-colors">
                  <div className={`w-2 h-2 rounded-full ${
                    activity.tipo === 'chamado' ? 'bg-destructive' :
                    activity.tipo === 'equipamento' ? 'bg-primary' :
                    activity.tipo === 'sistema' ? 'bg-purple-500' :
                    'bg-green-500'
                  }`} />
                  <div className="flex-1 space-y-1">
                    <p className="text-sm font-medium leading-none">
                      {activity.titulo}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {activity.cliente}
                    </p>
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {formatTime(activity.timestamp)}
                  </div>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

// Função para gerar atividades mock quando não há dados da API
function generateMockActivities() {
  return [
    {
      id: 1,
      tipo: 'chamado',
      titulo: 'Novo chamado aberto - TV sem sinal',
      cliente: 'Grupo Getan',
      timestamp: new Date(Date.now() - 1000 * 60 * 30).toISOString() // 30 min atrás
    },
    {
      id: 2,
      tipo: 'equipamento',
      titulo: 'Equipamento associado à suíte 205',
      cliente: 'Rede Passion',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString() // 2h atrás
    },
    {
      id: 3,
      tipo: 'sistema',
      titulo: 'Backup do sistema realizado',
      cliente: 'Sistema',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 6).toISOString() // 6h atrás
    },
    {
      id: 4,
      tipo: 'manutencao',
      titulo: 'Manutenção preventiva concluída',
      cliente: 'Hotel Executive',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString() // 1 dia atrás
    }
  ]
}
