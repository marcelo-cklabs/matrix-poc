'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card'
import { ChamadosStatusChart } from './charts/ChamadosStatusChart'
import { ChamadosCategoriaChart } from './charts/ChamadosCategoriaChart'
import { ChamadosPrioridadeChart } from './charts/ChamadosPrioridadeChart'
import { EmpresasChamadosChart } from './charts/EmpresasChamadosChart'
import { EmpresasPaineisChart } from './charts/EmpresasPaineisChart'
import { MetricasSuporte, InsightsSuporte } from './charts/MetricasSuporte'
import { TimelineAtividades, useTimelineAtividades } from './charts/TimelineAtividades'
import { useDashboardData } from '../hooks/useDashboardData'
import { useAuth } from './auth/auth-system'
import { 
  AlertTriangle, 
  Monitor, 
  Ticket, 
  TrendingUp, 
  Clock, 
  CheckCircle, 
  Users,
  BarChart3,
  RefreshCw
} from 'lucide-react'
import { Button } from './ui/button'

export function Dashboard() {
  const { data, loading } = useDashboardData()
  const { usuario, isGerente } = useAuth()
  const { loading: timelineLoading, refresh: refreshTimeline } = useTimelineAtividades()

  if (loading) {
    return (
      <div className="p-6">
        <div className="space-y-6">
          {/* Header Skeleton */}
          <div className="space-y-2">
            <div className="h-8 bg-muted rounded w-48" />
            <div className="h-4 bg-muted rounded w-64" />
          </div>

          {/* Métricas Skeleton */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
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
      </div>
    )
  }

  if (!data) return null

  // Preparar dados para os componentes de métricas
  const dadosMetricas = {
    chamadosAbertos: data.resumo.totalChamadosAbertos,
    chamadosEmAndamento: data.resumo.chamadosEmAndamento,
    chamadosResolvidos: data.resumo.chamadosResolvidos,
    tempoMedioResolucao: data.resumo.tempoMedioResolucao,
    chamadosPorUsuario: [
      { usuarioId: 'user-001', nome: 'Ana Paula Oliveira', total: 12 },
      { usuarioId: 'user-002', nome: 'João Marcos Santos', total: 8 },
      { usuarioId: 'user-003', nome: 'Maria Fernanda Costa', total: 10 },
      { usuarioId: 'user-004', nome: 'Rafael Pereira Lima', total: 6 },
      { usuarioId: 'user-005', nome: 'Carlos Roberto Silva', total: 14 }
    ],
    distribuicaoPrioridade: {
      critica: 3,
      alta: 12,
      media: 25,
      baixa: 10
    }
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
          <p className="text-muted-foreground">
            Bem-vindo, {usuario?.nome?.split(' ')[0]} • Sistema Matrix - Visão geral de suporte e gestão
          </p>
        </div>
        
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={refreshTimeline}>
            <RefreshCw className="h-4 w-4 mr-2" />
            Atualizar
          </Button>
          <Button variant="outline" size="sm">
            <BarChart3 className="h-4 w-4 mr-2" />
            Relatórios
          </Button>
        </div>
      </div>

      {/* Métricas Principais de Suporte */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <Ticket className="h-5 w-5" />
          <h2 className="text-xl font-semibold">Métricas de Suporte</h2>
        </div>
        <MetricasSuporte dados={dadosMetricas} />
      </div>

      {/* Insights Adicionais */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <Users className="h-5 w-5" />
          <h2 className="text-xl font-semibold">Insights da Equipe</h2>
        </div>
        <InsightsSuporte dados={dadosMetricas} />
      </div>

      {/* Gráficos de Chamados - Primeira linha */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <BarChart3 className="h-5 w-5" />
          <h2 className="text-xl font-semibold">Análise de Chamados</h2>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Chamados por Status</CardTitle>
              <CardDescription>
                Distribuição atual dos chamados por situação
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ChamadosStatusChart data={data.graficos.chamadosPorStatus} />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Chamados por Categoria</CardTitle>
              <CardDescription>
                Problemas de Hardware vs Software
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ChamadosCategoriaChart data={data.graficos.chamadosPorCategoria} />
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Gráficos de Chamados - Segunda linha */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Chamados por Prioridade</CardTitle>
            <CardDescription>
              Distribuição por nível de urgência
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ChamadosPrioridadeChart data={data.graficos.chamadosPorPrioridade} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Ranking por Cliente</CardTitle>
            <CardDescription>
              Clientes com mais chamados abertos
            </CardDescription>
          </CardHeader>
          <CardContent>
            <EmpresasChamadosChart data={data.graficos.chamadosPorCliente.map(item => ({
              cliente: item.nome,
              quantidade: item.total
            }))} />
          </CardContent>
        </Card>
      </div>

      {/* Métricas de Equipamentos */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <Monitor className="h-5 w-5" />
          <h2 className="text-xl font-semibold">Gestão de Equipamentos</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="border-l-4 border-l-orange-500">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Painéis Não Associados
              </CardTitle>
              <AlertTriangle className="h-4 w-4 text-orange-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-orange-600">{data.resumo.totalPaineisNaoAssociados}</div>
              <p className="text-xs text-muted-foreground">
                <span className="text-orange-500">{Math.round((data.resumo.totalPaineisNaoAssociados / data.resumo.totalEquipamentos) * 100)}%</span> do total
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
              <div className="text-2xl font-bold">{data.resumo.totalEquipamentos}</div>
              <p className="text-xs text-muted-foreground">
                Equipamentos cadastrados
              </p>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-green-500">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Taxa de Associação
              </CardTitle>
              <TrendingUp className="h-4 w-4 text-green-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">{data.resumo.taxaAssociacao}%</div>
              <p className="text-xs text-muted-foreground">
                <span className="text-green-500">+2%</span> este mês
              </p>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Gráfico de Equipamentos */}
      <Card>
        <CardHeader>
          <CardTitle>Painéis Não Associados por Cliente</CardTitle>
          <CardDescription>
            Equipamentos que precisam ser vinculados a suítes
          </CardDescription>
        </CardHeader>
        <CardContent>
          <EmpresasPaineisChart data={data.graficos.paineisNaoAssociadosPorCliente.map(item => ({
            cliente: item.nome,
            quantidade: item.total
          }))} />
        </CardContent>
      </Card>

      {/* Timeline de Atividades */}
      <TimelineAtividades 
        atividades={data.atividades}
        loading={timelineLoading}
        onRefresh={refreshTimeline}
      />

      {/* Resumo de Performance (apenas para gerentes) */}
      {isGerente && (
        <Card className="bg-gradient-to-r from-primary/10 to-accent/10 border-primary/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5" />
              Resumo Executivo
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-center">
              <div>
                <div className="text-2xl font-bold text-primary">{data.resumo.totalChamadosAbertos + data.resumo.chamadosEmAndamento}</div>
                <div className="text-sm text-muted-foreground">Chamados Ativos</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-green-600">{data.resumo.chamadosResolvidos}</div>
                <div className="text-sm text-muted-foreground">Resolvidos Hoje</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-orange-600">{dadosMetricas.distribuicaoPrioridade.critica + dadosMetricas.distribuicaoPrioridade.alta}</div>
                <div className="text-sm text-muted-foreground">Alta Prioridade</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-blue-600">{data.resumo.tempoMedioResolucao}h</div>
                <div className="text-sm text-muted-foreground">Tempo Médio</div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
