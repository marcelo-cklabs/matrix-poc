'use client'

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

interface ChartData {
  prioridade: string
  total: number
}

interface ChamadosPrioridadeChartProps {
  data: { prioridade: string; total: number }[]
}

export function ChamadosPrioridadeChart({ data }: ChamadosPrioridadeChartProps) {
  // Verificação de segurança para dados vazios ou undefined
  if (!data || !Array.isArray(data) || data.length === 0) {
    return (
      <div className="w-full h-64 flex items-center justify-center">
        <p className="text-muted-foreground text-sm">Nenhum dado disponível</p>
      </div>
    )
  }

  // Cores por prioridade
  const prioridadeColors: Record<string, string> = {
    'Crítica': '#dc2626',    // Vermelho escuro
    'Alta': '#ea580c',       // Laranja escuro
    'Média': '#ca8a04',      // Amarelo escuro
    'Baixa': '#16a34a'       // Verde
  }

  // Ordenar dados por ordem de prioridade
  const ordemPrioridade = ['Crítica', 'Alta', 'Média', 'Baixa']
  const chartData = data
    .sort((a, b) => ordemPrioridade.indexOf(a.prioridade) - ordemPrioridade.indexOf(b.prioridade))
    .map(item => ({
      ...item,
      fill: prioridadeColors[item.prioridade] || '#6b7280'
    }))

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0]
      const total = chartData.reduce((acc, item) => acc + item.total, 0)
      const percentage = total > 0 ? ((data.value / total) * 100).toFixed(1) : '0'
      
      return (
        <div className="bg-background border border-border rounded-lg p-3 shadow-lg">
          <p className="font-medium">Prioridade {label}</p>
          <p className="text-sm text-muted-foreground">
            {data.value} chamados ({percentage}%)
          </p>
        </div>
      )
    }
    return null
  }

  return (
    <div className="w-full h-64">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={chartData}
          margin={{
            top: 20,
            right: 30,
            left: 20,
            bottom: 5,
          }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#333333" />
          <XAxis 
            dataKey="prioridade" 
            stroke="#94a3b8"
            fontSize={12}
            tickLine={false}
          />
          <YAxis 
            stroke="#94a3b8"
            fontSize={12}
            tickLine={false}
            axisLine={false}
          />
          <Tooltip content={<CustomTooltip />} />
          <Bar 
            dataKey="total" 
            fill="#4A90E2"
            radius={[4, 4, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
