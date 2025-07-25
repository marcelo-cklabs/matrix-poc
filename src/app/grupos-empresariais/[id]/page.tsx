'use client'

import { useState, useMemo } from 'react'
import Link from 'next/link'
import { useParams, useRouter } from 'next/navigation'
import { GrupoEmpresarial, Cliente, Chamado, Equipamento, Suite } from '@/types'
import { 
  clientes, 
  suites, 
  gruposEmpresariais, 
  chamados, 
  equipamentos,
  cidades,
  estados,
  enderecos
} from '@/data'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { useAuth, ProtectedRoute } from '@/components/auth/auth-system'
import { 
  ArrowLeft,
  Building2, 
  Users,
  MapPin,
  Monitor,
  AlertTriangle,
  ExternalLink,
  Edit,
  Plus,
  AlertCircle,
  Clock,
  CheckCircle,
  FileText,
  Building
} from 'lucide-react'

export default function GrupoEmpresarialDetailsPage() {
  return (
    <ProtectedRoute requiredRole="gerente_suporte">
      <GrupoEmpresarialDetailsContent />
    </ProtectedRoute>
  )
}

function GrupoEmpresarialDetailsContent() {
  const params = useParams()
  const router = useRouter()
  const { isGerente } = useAuth()
  const grupoId = params.id as string

  // Buscar grupo empresarial
  const grupo = useMemo(() => {
    return gruposEmpresariais.find(g => g.id === grupoId)
  }, [grupoId])

  // Buscar clientes do grupo
  const clientesDoGrupo = useMemo(() => {
    return clientes.filter(c => c.grupoEmpresarialId === grupoId)
  }, [grupoId])

  // Buscar todas as suítes dos clientes do grupo
  const suitesDoGrupo = useMemo(() => {
    const clienteIds = clientesDoGrupo.map(c => c.id)
    return suites.filter(s => clienteIds.includes(s.clienteId))
  }, [clientesDoGrupo])

  // Buscar todos os chamados dos clientes do grupo
  const chamadosDoGrupo = useMemo(() => {
    const clienteIds = clientesDoGrupo.map(c => c.id)
    return chamados.filter(c => clienteIds.includes(c.clienteId))
  }, [clientesDoGrupo])

  // Buscar todos os equipamentos dos clientes do grupo
  const equipamentosDoGrupo = useMemo(() => {
    const clienteIds = clientesDoGrupo.map(c => c.id)
    return equipamentos.filter(e => clienteIds.includes(e.clienteId))
  }, [clientesDoGrupo])

  // Calcular estatísticas consolidadas
  const estatisticas = useMemo(() => {
    const totalClientes = clientesDoGrupo.length
    const clientesAtivos = clientesDoGrupo.filter(c => c.ativo).length
    
    const totalSuites = suitesDoGrupo.length
    const suitesAtivas = suitesDoGrupo.filter(s => s.ativo).length
    
    const totalEquipamentos = equipamentosDoGrupo.length
    const equipamentosAssociados = equipamentosDoGrupo.filter(e => e.suiteId).length
    const equipamentosOrfaos = totalEquipamentos - equipamentosAssociados
    
    const totalChamados = chamadosDoGrupo.length
    const chamadosAbertos = chamadosDoGrupo.filter(c => c.status === 'aberto').length
    const chamadosEmAndamento = chamadosDoGrupo.filter(c => c.status === 'em_andamento').length
    const chamadosResolvidos = chamadosDoGrupo.filter(c => c.status === 'resolvido').length
    const chamadosFechados = chamadosDoGrupo.filter(c => c.status === 'fechado').length
    
    // Calcular taxa de associação
    const taxaAssociacao = totalEquipamentos > 0 ? 
      Math.round((equipamentosAssociados / totalEquipamentos) * 100) : 0

    return {
      totalClientes,
      clientesAtivos,
      totalSuites,
      suitesAtivas,
      totalEquipamentos,
      equipamentosAssociados,
      equipamentosOrfaos,
      taxaAssociacao,
      totalChamados,
      chamadosAbertos,
      chamadosEmAndamento,
      chamadosResolvidos,
      chamadosFechados
    }
  }, [clientesDoGrupo, suitesDoGrupo, equipamentosDoGrupo, chamadosDoGrupo])

  // Função para obter nome da cidade através do endereço
  const getNomeCidade = (enderecoId: string) => {
    const endereco = enderecos.find(e => e.id === enderecoId)
    if (!endereco) return 'N/A'
    const cidade = cidades.find(c => c.id === endereco.cidadeId)
    return cidade?.nome || 'N/A'
  }

  // Função para obter sigla do estado através do endereço
  const getSiglaEstado = (enderecoId: string) => {
    const endereco = enderecos.find(e => e.id === enderecoId)
    if (!endereco) return 'N/A'
    const cidade = cidades.find(c => c.id === endereco.cidadeId)
    if (!cidade) return 'N/A'
    const estado = estados.find(e => e.id === cidade.estadoId)
    return estado?.sigla || 'N/A'
  }

  // Formatação de data
  const formatarData = (dataISO: string) => {
    return new Date(dataISO).toLocaleDateString('pt-BR')
  }

  if (!grupo) {
    return (
      <div className="p-6">
        <Card className="border-destructive">
          <CardContent className="pt-6">
            <div className="flex items-center gap-3 text-destructive mb-4">
              <AlertCircle className="h-5 w-5" />
              <div>
                <h3 className="font-medium">Grupo empresarial não encontrado</h3>
                <p className="text-sm text-muted-foreground mt-1">
                  O grupo com ID &ldquo;{grupoId}&rdquo; não existe no sistema.
                </p>
              </div>
            </div>
            <Link href="/grupos-empresariais">
              <Button variant="outline">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Voltar para Grupos Empresariais
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href="/grupos-empresariais">
            <Button variant="ghost" size="sm">
              <ArrowLeft className="h-4 w-4" />
            </Button>
          </Link>
          
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-3xl font-bold text-foreground">{grupo.nome}</h1>
              {!grupo.ativo && (
                <Badge variant="destructive">Inativo</Badge>
              )}
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <Users className="h-4 w-4" />
              <span>{estatisticas.totalClientes} cliente(s) vinculado(s)</span>
            </div>
          </div>
        </div>

        <div className="flex gap-2">
          {isGerente && (
            <Button variant="outline" size="sm">
              <Edit className="h-4 w-4 mr-2" />
              Editar Grupo
            </Button>
          )}
          <Button size="sm">
            <Plus className="h-4 w-4 mr-2" />
            Vincular Cliente
          </Button>
        </div>
      </div>

      {/* Cards de Estatísticas Consolidadas */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Clientes */}
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Clientes</p>
                <p className="text-2xl font-bold">{estatisticas.totalClientes}</p>
                <p className="text-xs text-muted-foreground">
                  {estatisticas.clientesAtivos} ativos
                </p>
              </div>
              <Building2 className="h-8 w-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>

        {/* Suítes */}
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Suítes</p>
                <p className="text-2xl font-bold">{estatisticas.totalSuites}</p>
                <p className="text-xs text-muted-foreground">
                  {estatisticas.suitesAtivas} ativas
                </p>
              </div>
              <Users className="h-8 w-8 text-green-500" />
            </div>
          </CardContent>
        </Card>

        {/* Equipamentos */}
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Equipamentos</p>
                <p className="text-2xl font-bold">{estatisticas.totalEquipamentos}</p>
                <p className="text-xs text-muted-foreground">
                  {estatisticas.equipamentosOrfaos} não associados
                </p>
              </div>
              <Monitor className="h-8 w-8 text-purple-500" />
            </div>
          </CardContent>
        </Card>

        {/* Chamados */}
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Chamados</p>
                <p className="text-2xl font-bold">{estatisticas.totalChamados}</p>
                <p className="text-xs text-muted-foreground">
                  {estatisticas.chamadosAbertos} abertos
                </p>
              </div>
              <AlertTriangle className="h-8 w-8 text-orange-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Informações do Grupo e Resumo */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Informações do Grupo */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Building className="h-5 w-5" />
                Informações do Grupo
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-3">
                  <div>
                    <span className="font-medium">Nome do Grupo:</span>
                    <p className="text-sm">{grupo.nome}</p>
                  </div>
                  
                  <div>
                    <span className="font-medium">Status:</span>
                    <div className="mt-1">
                      <Badge variant={grupo.ativo ? 'default' : 'secondary'}>
                        {grupo.ativo ? 'Ativo' : 'Inativo'}
                      </Badge>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <div>
                    <span className="font-medium">Total de Clientes:</span>
                    <p className="text-sm">{estatisticas.totalClientes}</p>
                  </div>
                  
                  <div>
                    <span className="font-medium">Taxa de Associação:</span>
                    <p className="text-sm">{estatisticas.taxaAssociacao}% dos equipamentos</p>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-muted-foreground">Criado em:</span>
                    <p className="font-medium">{formatarData(grupo.createdAt)}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Última atualização:</span>
                    <p className="font-medium">{formatarData(grupo.updatedAt)}</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Resumo de Chamados Consolidado */}
        <div>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5" />
                  Chamados do Grupo
                </div>
                <Link href={`/chamados?grupo=${grupo.id}`}>
                  <Button variant="ghost" size="sm">
                    <ExternalLink className="h-4 w-4" />
                  </Button>
                </Link>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <AlertTriangle className="h-4 w-4 text-red-500" />
                  <span className="text-sm">Abertos</span>
                </div>
                <Badge variant="destructive">{estatisticas.chamadosAbertos}</Badge>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-orange-500" />
                  <span className="text-sm">Em Andamento</span>
                </div>
                <Badge variant="secondary">{estatisticas.chamadosEmAndamento}</Badge>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-blue-500" />
                  <span className="text-sm">Resolvidos</span>
                </div>
                <Badge variant="outline">{estatisticas.chamadosResolvidos}</Badge>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  <span className="text-sm">Fechados</span>
                </div>
                <Badge variant="outline">{estatisticas.chamadosFechados}</Badge>
              </div>

              {estatisticas.totalChamados > 0 && (
                <div className="pt-3 border-t">
                  <Link href={`/chamados/novo?grupo=${grupo.id}`}>
                    <Button size="sm" className="w-full">
                      <Plus className="h-4 w-4 mr-2" />
                      Novo Chamado
                    </Button>
                  </Link>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Lista de Clientes do Grupo */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <Building2 className="h-5 w-5" />
              Clientes do Grupo ({clientesDoGrupo.length})
            </CardTitle>
            <Button size="sm">
              <Plus className="h-4 w-4 mr-2" />
              Vincular Cliente
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          {clientesDoGrupo.length === 0 ? (
            <div className="text-center py-8">
              <Building2 className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-medium text-foreground mb-2">
                Nenhum cliente vinculado
              </h3>
              <p className="text-muted-foreground mb-4">
                Este grupo ainda não possui clientes vinculados.
              </p>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Vincular primeiro cliente
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {clientesDoGrupo.map((cliente) => {
                const suitesDoCliente = suitesDoGrupo.filter(s => s.clienteId === cliente.id)
                const equipamentosDoCliente = equipamentosDoGrupo.filter(e => e.clienteId === cliente.id)
                const chamadosDoCliente = chamadosDoGrupo.filter(c => c.clienteId === cliente.id)
                const chamadosAbertosCliente = chamadosDoCliente.filter(c => c.status === 'aberto').length

                return (
                  <Card key={cliente.id} className="hover:shadow-md transition-shadow">
                    <CardContent className="pt-4">
                      <div className="space-y-3">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <h4 className="font-medium text-foreground text-lg line-clamp-2">
                              {cliente.nome}
                            </h4>
                            <p className="text-sm text-muted-foreground mt-1">
                              CNPJ: {cliente.cnpj}
                            </p>
                          </div>
                          <Badge variant={cliente.ativo ? 'default' : 'secondary'} className="text-xs">
                            {cliente.ativo ? 'Ativo' : 'Inativo'}
                          </Badge>
                        </div>
                        
                        <div className="text-sm text-muted-foreground space-y-1">
                          <p className="flex items-center gap-1">
                            <MapPin className="h-3 w-3" />
                            {getNomeCidade(cliente.enderecoId)}, {getSiglaEstado(cliente.enderecoId)}
                          </p>
                          <p className="flex items-center gap-1">
                            <Users className="h-3 w-3" />
                            {suitesDoCliente.length} suítes
                          </p>
                          <p className="flex items-center gap-1">
                            <Monitor className="h-3 w-3" />
                            {equipamentosDoCliente.length} equipamentos
                          </p>
                          {chamadosAbertosCliente > 0 && (
                            <p className="flex items-center gap-1 text-red-600">
                              <AlertTriangle className="h-3 w-3" />
                              {chamadosAbertosCliente} chamados abertos
                            </p>
                          )}
                        </div>
                        
                        <div className="flex items-center justify-between pt-2">
                          <span className="text-xs text-muted-foreground">
                            {chamadosDoCliente.length} chamados total
                          </span>
                          <div className="flex gap-1">
                            <Link href={`/clientes/${cliente.id}`}>
                              <Button variant="ghost" size="sm" title="Ver detalhes">
                                <ExternalLink className="h-3 w-3" />
                              </Button>
                            </Link>
                            {isGerente && (
                              <Button variant="ghost" size="sm" title="Editar cliente">
                                <Edit className="h-3 w-3" />
                              </Button>
                            )}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Chamados Recentes do Grupo */}
      {chamadosDoGrupo.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <FileText className="h-5 w-5" />
                Chamados Recentes do Grupo
              </div>
              <Link href={`/chamados?grupo=${grupo.id}`}>
                <Button variant="ghost" size="sm">
                  Ver Todos
                  <ExternalLink className="h-4 w-4 ml-2" />
                </Button>
              </Link>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {chamadosDoGrupo
                .sort((a, b) => new Date(b.dataAbertura).getTime() - new Date(a.dataAbertura).getTime())
                .slice(0, 8) // Mostrar mais chamados pois é consolidado
                .map((chamado) => {
                  const cliente = clientesDoGrupo.find(c => c.id === chamado.clienteId)
                  return (
                    <Link 
                      key={chamado.id} 
                      href={`/chamados/${chamado.id}`}
                      className="block"
                    >
                      <div className="flex items-center justify-between p-3 rounded-lg hover:bg-muted/50 transition-colors">
                        <div className="flex-1">
                          <h4 className="font-medium text-sm line-clamp-1">{chamado.titulo}</h4>
                          <p className="text-xs text-muted-foreground">
                            {cliente?.nome} • {chamado.nomeContato} • {formatarData(chamado.dataAbertura)}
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
                            {chamado.status === 'atribuido' && 'Atribuído'}
                          </Badge>
                        </div>
                      </div>
                    </Link>
                  )
                })}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
