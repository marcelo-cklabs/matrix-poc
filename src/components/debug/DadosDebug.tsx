'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card'
import { dashboardData, clientes, usuariosEcxus, chamados } from '../../data'

export function DadosDebug() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Simular carregamento
    setTimeout(() => setLoading(false), 1000)
  }, [])

  if (loading) {
    return <div className="p-6">Carregando dados de debug...</div>
  }

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-3xl font-bold">🔧 Dados de Debug - Sistema Matrix</h1>
      
      {/* Resumo Dashboard */}
      <Card>
        <CardHeader>
          <CardTitle>📊 Dashboard Data</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <p className="text-sm text-muted-foreground">Chamados Abertos</p>
              <p className="text-2xl font-bold">{dashboardData.resumo.totalChamadosAbertos}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Em Andamento</p>
              <p className="text-2xl font-bold">{dashboardData.resumo.chamadosEmAndamento}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Resolvidos</p>
              <p className="text-2xl font-bold">{dashboardData.resumo.chamadosResolvidos}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Tempo Médio</p>
              <p className="text-2xl font-bold">{dashboardData.resumo.tempoMedioResolucao}h</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Clientes */}
      <Card>
        <CardHeader>
          <CardTitle>👥 Clientes ({clientes.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {clientes.slice(0, 5).map(cliente => (
              <div key={cliente.id} className="flex justify-between items-center p-2 border rounded">
                <div>
                  <p className="font-medium">{cliente.nome}</p>
                  <p className="text-sm text-muted-foreground">{cliente.cnpj}</p>
                </div>
                <div className="text-sm">
                  {cliente.grupoEmpresarialId ? '🏢 Com Grupo' : '🏪 Independente'}
                </div>
              </div>
            ))}
            <p className="text-sm text-muted-foreground">... e mais {clientes.length - 5} clientes</p>
          </div>
        </CardContent>
      </Card>

      {/* Usuários Ecxus */}
      <Card>
        <CardHeader>
          <CardTitle>🧑‍💻 Usuários Ecxus ({usuariosEcxus.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {usuariosEcxus.map(usuario => (
              <div key={usuario.id} className="flex justify-between items-center p-2 border rounded">
                <div>
                  <p className="font-medium">{usuario.nome}</p>
                  <p className="text-sm text-muted-foreground">{usuario.email}</p>
                </div>
                <div className="text-sm">
                  {usuario.perfil === 'gerente_suporte' ? '👨‍💼 Gerente' : '🔧 Técnico'}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Chamados por Status */}
      <Card>
        <CardHeader>
          <CardTitle>📞 Chamados por Status ({chamados.length} total)</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {['aberto', 'atribuido', 'em_andamento', 'resolvido', 'fechado'].map(status => {
              const count = chamados.filter(c => c.status === status).length
              const percentage = Math.round((count / chamados.length) * 100)
              
              return (
                <div key={status} className="text-center p-3 border rounded">
                  <p className="text-lg font-bold">{count}</p>
                  <p className="text-sm capitalize">{status.replace('_', ' ')}</p>
                  <p className="text-xs text-muted-foreground">{percentage}%</p>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>

      {/* Atividades Recentes */}
      <Card>
        <CardHeader>
          <CardTitle>📋 Atividades Recentes ({dashboardData.atividades.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {dashboardData.atividades.map(atividade => (
              <div key={atividade.id} className="p-2 border rounded">
                <p className="font-medium">{atividade.descricao}</p>
                <div className="text-sm text-muted-foreground">
                  {atividade.clienteNome} • {atividade.usuarioNome} • {new Date(atividade.timestamp).toLocaleString('pt-BR')}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Status do Sistema */}
      <Card>
        <CardHeader>
          <CardTitle>⚡ Status do Sistema</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span>✅ Tipos TypeScript</span>
              <span>Atualizados</span>
            </div>
            <div className="flex justify-between">
              <span>✅ Dados Fictícios</span>
              <span>Carregados</span>
            </div>
            <div className="flex justify-between">
              <span>✅ Dashboard</span>
              <span>Funcionando</span>
            </div>
            <div className="flex justify-between">
              <span>⏳ Lista de Clientes</span>
              <span>Sprint 2</span>
            </div>
            <div className="flex justify-between">
              <span>⏳ Sistema de Chamados</span>
              <span>Sprint 4</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
