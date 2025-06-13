'use client'

import { useState, useEffect } from 'react'
import { DashboardStats } from '../types'

export function useDashboardData() {
  const [stats, setStats] = useState<DashboardStats | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Simular carregamento de dados
    const loadData = async () => {
      setLoading(true)
      
      try {
        // Simular delay de API
        await new Promise(resolve => setTimeout(resolve, 500))
        
        // Carregar dados do arquivo JSON
        const response = await fetch('/data/mock-data.json')
        if (!response.ok) {
          throw new Error('Erro ao carregar dados')
        }
        
        const mockData = await response.json()
        const { clientes, chamados, equipamentos } = mockData
      
      // Calcular total de chamados abertos
      const totalChamadosAbertos = chamados.filter(
        chamado => chamado.status === 'aberto'
      ).length

      // Calcular equipamentos não associados
      const totalPaineisNaoAssociados = equipamentos.filter(
        eq => !eq.suiteId
      ).length

      // Agrupar chamados por cliente
      const chamadosPorCliente = chamados
        .filter(chamado => chamado.status === 'aberto')
        .reduce((acc, chamado) => {
          const cliente = clientes.find(c => c.id === chamado.clienteId)
          if (cliente) {
            acc[cliente.nome] = (acc[cliente.nome] || 0) + 1
          }
          return acc
        }, {} as Record<string, number>)

      const clientesComChamados = Object.entries(chamadosPorCliente)
        .map(([cliente, quantidade]) => ({ cliente, quantidade }))
        .sort((a, b) => b.quantidade - a.quantidade)

      // Simular distribuição de painéis não associados por cliente
      const distribuicaoPaineis = [
        { cliente: 'Grupo Getan', quantidade: 8 },
        { cliente: 'Rede Passion', quantidade: 5 },
        { cliente: 'Hotel Executive', quantidade: 3 },
        { cliente: 'Outros', quantidade: 2 }
      ]

      const dashboardStats: DashboardStats = {
        totalChamadosAbertos,
        totalPaineisNaoAssociados,
        clientesComChamados,
        clientesComPaineisNaoAssociados: distribuicaoPaineis
      }

        setStats(dashboardStats)
        setLoading(false)
      } catch (error) {
        console.error('Erro ao carregar dados do dashboard:', error)
        setLoading(false)
      }
    }

    loadData()
  }, [])

  return { stats, loading }
}
