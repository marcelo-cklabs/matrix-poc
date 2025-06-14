'use client'

import { useState, useEffect } from 'react'
import { DashboardStats } from '../types'

export function useDashboardData() {
  const [stats, setStats] = useState<DashboardStats | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Carregar dados do SQLite via API
    const loadData = async () => {
      setLoading(true)
      
      try {
        // Simular delay de API
        await new Promise(resolve => setTimeout(resolve, 500))
        
        // Carregar dados do dashboard via SQLite
        console.log('Fazendo request para /api/dashboard...');
        const response = await fetch('/api/dashboard')
        
        console.log('Response recebida:', {
          status: response.status,
          statusText: response.statusText,
          ok: response.ok
        });
        
        if (!response.ok) {
          // Tentar ler o erro da resposta
          const errorText = await response.text();
          console.error('Erro da API dashboard:', {
            status: response.status,
            statusText: response.statusText,
            error: errorText
          });
          throw new Error(`Erro ${response.status}: ${errorText}`);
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
