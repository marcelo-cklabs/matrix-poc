'use client'

import { useState, useEffect } from 'react'
import { DashboardData } from '../types'

export function useDashboardData() {
  const [data, setData] = useState<DashboardData | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Carregar dados da API
    const loadData = async () => {
      setLoading(true)
      
      try {
        const response = await fetch('/api/dashboard')
        if (!response.ok) {
          throw new Error('Erro ao carregar dados do dashboard')
        }
        
        const apiData = await response.json()
        
        // Converter formato da API para o formato esperado pelo DashboardData
        const dashboardData: DashboardData = {
          resumo: {
            totalChamadosAbertos: apiData.metricas.chamadosAbertos,
            totalPaineisNaoAssociados: apiData.metricas.painelNaoAssociados,
            totalEquipamentos: apiData.metricas.totalEquipamentos,
            taxaAssociacao: apiData.metricas.taxaAssociacao,
            chamadosEmAndamento: 5, // Valor fixo por enquanto
            chamadosResolvidos: 8, // Valor fixo por enquanto
            tempoMedioResolucao: 8.5 // Valor fixo por enquanto
          },
          graficos: {
            chamadosPorCliente: apiData.chamadosPorCliente.map((item: any) => ({
              nome: item.cliente,
              total: item.quantidade
            })),
            paineisNaoAssociadosPorCliente: apiData.painelPorCliente.map((item: any) => ({
              nome: item.cliente,
              total: item.quantidade
            })),
            chamadosPorStatus: [
              { status: 'Fechados', total: 25 },
              { status: 'Abertos', total: apiData.metricas.chamadosAbertos },
              { status: 'Resolvidos', total: 8 },
              { status: 'Em Andamento', total: 5 },
              { status: 'Atribuídos', total: 4 }
            ],
            chamadosPorCategoria: [
              { categoria: 'Hardware', total: 32 },
              { categoria: 'Software', total: 18 }
            ],
            chamadosPorPrioridade: [
              { prioridade: 'Média', total: 25 },
              { prioridade: 'Alta', total: 12 },
              { prioridade: 'Baixa', total: 10 },
              { prioridade: 'Crítica', total: 3 }
            ]
          },
          atividades: apiData.atividadesRecentes.map((atividade: any) => ({
            id: atividade.id.toString(),
            tipo: mapTipoAtividade(atividade.tipo),
            descricao: atividade.titulo,
            timestamp: atividade.timestamp,
            clienteNome: atividade.cliente,
            usuarioNome: 'Sistema'
          }))
        }
        
        setData(dashboardData)
        setLoading(false)
      } catch (error) {
        console.error('Erro ao carregar dados do dashboard:', error)
        setLoading(false)
      }
    }

    loadData()
  }, [])

  return { data, loading }
}

// Função auxiliar para mapear tipos de atividade
function mapTipoAtividade(tipo: string): 'chamado_aberto' | 'chamado_fechado' | 'chamado_atribuido' | 'equipamento_associado' | 'cliente_cadastrado' {
  switch (tipo) {
    case 'chamado':
      return 'chamado_aberto'
    case 'equipamento':
      return 'equipamento_associado'
    case 'sistema':
      return 'cliente_cadastrado'
    case 'manutencao':
      return 'chamado_fechado'
    default:
      return 'chamado_aberto'
  }
}

// Hook para estatísticas específicas de chamados
export function useChamadosStats() {
  const [loading, setLoading] = useState(true)
  const { data } = useDashboardData()

  useEffect(() => {
    if (data) {
      setLoading(false)
    }
  }, [data])

  const stats = data ? {
    total: data.resumo.totalChamadosAbertos + data.resumo.chamadosEmAndamento + data.resumo.chamadosResolvidos,
    abertos: data.resumo.totalChamadosAbertos,
    emAndamento: data.resumo.chamadosEmAndamento,
    resolvidos: data.resumo.chamadosResolvidos,
    tempoMedio: data.resumo.tempoMedioResolucao
  } : null

  return { stats, loading }
}
