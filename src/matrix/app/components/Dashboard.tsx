'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card'
import { EmpresasChamadosChart } from './charts/EmpresasChamadosChart'
import { EmpresasPaineisChart } from './charts/EmpresasPaineisChart'
import { useDashboardData } from '../hooks/useDashboardData'
import { AlertTriangle, Monitor, Ticket, TrendingUp } from 'lucide-react'

export function Dashboard() {
  const { stats, loading } = useDashboardData()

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
          Visão geral do sistema Matrix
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
            <div className="text-2xl font-bold">127</div>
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
            <div className="text-2xl font-bold">85%</div>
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
            Últimas ações realizadas no sistema
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              {
                action: 'Novo chamado aberto',
                description: 'Ar condicionado não funciona - Getan Centro, Suíte 205',
                time: '2 horas atrás',
                type: 'chamado'
              },
              {
                action: 'Equipamento associado',
                description: 'TV Smart LG associada à Suíte 301 - Passion Oeste',
                time: '4 horas atrás',
                type: 'associacao'
              },
              {
                action: 'Novo equipamento cadastrado',
                description: 'Ar condicionado Samsung AR12 - Código: AR-128',
                time: '1 dia atrás',
                type: 'equipamento'
              },
              {
                action: 'Chamado resolvido',
                description: 'Sistema de som reparado - Hotel Executive',
                time: '2 dias atrás',
                type: 'resolucao'
              }
            ].map((activity, index) => (
              <div key={index} className="flex items-center space-x-4 p-3 rounded-lg hover:bg-muted/50 transition-colors">
                <div className={`w-2 h-2 rounded-full ${
                  activity.type === 'chamado' ? 'bg-destructive' :
                  activity.type === 'associacao' ? 'bg-accent' :
                  activity.type === 'equipamento' ? 'bg-primary' :
                  'bg-green-500'
                }`} />
                <div className="flex-1 space-y-1">
                  <p className="text-sm font-medium leading-none">
                    {activity.action}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {activity.description}
                  </p>
                </div>
                <div className="text-xs text-muted-foreground">
                  {activity.time}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
