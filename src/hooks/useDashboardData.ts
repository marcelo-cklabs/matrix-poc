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
        
        // Carregar dados do arquivo JSON específico do dashboard
        const response = await fetch('/data/mock-data-dashboard.json')
        if (!response.ok) {
          throw new Error('Erro ao carregar dados do dashboard')
        }
        
        const dashboardData = await response.json()
        const { metricas, chamadosPorCliente, painelPorCliente } = dashboardData
      
        const dashboardStats: DashboardStats = {
          totalChamadosAbertos: metricas.chamadosAbertos,
          totalPaineisNaoAssociados: metricas.painelNaoAssociados,
          clientesComChamados: chamadosPorCliente,
          clientesComPaineisNaoAssociados: painelPorCliente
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
