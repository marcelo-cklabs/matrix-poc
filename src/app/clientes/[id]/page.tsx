'use client'

import { useState, useMemo } from 'react'
import Link from 'next/link'
import { useParams, useRouter } from 'next/navigation'
import { Cliente, GrupoEmpresarial, Chamado, Equipamento, Local } from '@/types'
import { 
  clientes, 
  locais, 
  gruposEmpresariais, 
  chamados, 
  equipamentos,
  cidades,
  estados,
  enderecos,
  tiposLocal,
  categoriasSuite
} from '@/data'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { useAuth, ProtectedRoute } from '@/components/auth/auth-system'
import { 
  ArrowLeft,
  Building2, 
  Phone, 
  Mail, 
  MapPin,
  Users,
  Settings,
  Plus,
  AlertCircle,
  Edit,
  ExternalLink,
  Monitor,
  AlertTriangle,
  Clock,
  CheckCircle,
  FileText
} from 'lucide-react'

export default function ClienteDetailsPage() {
  return (
    <ProtectedRoute>
      <ClienteDetailsContent />
    </ProtectedRoute>
  )
}

function ClienteDetailsContent() {
  const params = useParams()
  const router = useRouter()
  const { isGerente } = useAuth()
  const clienteId = params.id as string

  // Buscar cliente
  const cliente = useMemo(() => {
    return clientes.find(c => c.id === clienteId)
  }, [clienteId])

  // Buscar grupo empresarial
  const grupoEmpresarial = useMemo(() => {
    if (!cliente?.grupoEmpresarialId) return null
    return gruposEmpresariais.find(g => g.id === cliente.grupoEmpresarialId)
  }, [cliente])

  // Buscar locais do cliente
  const locaisDoCliente = useMemo(() => {
    return locais.filter(l => l.clienteId === clienteId)
  }, [clienteId])

  // Buscar chamados do cliente
  const chamadosDoCliente = useMemo(() => {
    return chamados.filter(c => c.clienteId === clienteId)
  }, [clienteId])

  // Buscar equipamentos do cliente
  const equipamentosDoCliente = useMemo(() => {
    return equipamentos.filter(e => e.clienteId === clienteId)
  }, [clienteId])

  // Calcular estatísticas
  const estatisticas = useMemo(() => {
    const totalChamados = chamadosDoCliente.length
    const chamadosAbertos = chamadosDoCliente.filter(c => c.status === 'aberto').length
    const chamadosEmAndamento = chamadosDoCliente.filter(c => c.status === 'em_andamento').length
    const chamadosResolvidos = chamadosDoCliente.filter(c => c.status === 'resolvido').length
    const chamadosFechados = chamadosDoCliente.filter(c => c.status === 'fechado').length
    
    const totalEquipamentos = equipamentosDoCliente.length
    const equipamentosAssociados = equipamentosDoCliente.filter(e => e.localId).length
    const equipamentosLivres = totalEquipamentos - equipamentosAssociados
    
    const totalLocais = locaisDoCliente.length

    return {
      totalChamados,
      chamadosAbertos,
      chamadosEmAndamento,
      chamadosResolvidos,
      chamadosFechados,
      totalEquipamentos,
      equipamentosAssociados,
      equipamentosLivres,
      totalLocais
    }
  }, [chamadosDoCliente, equipamentosDoCliente, locaisDoCliente])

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

  if (!cliente) {
    return (
      <div className="p-6">
        <Card className="border-destructive">
          <CardContent className="pt-6">
            <div className="flex items-center gap-3 text-destructive mb-4">
              <AlertCircle className="h-5 w-5" />
              <div>
                <h3 className="font-medium">Cliente não encontrado</h3>
                <p className="text-sm text-muted-foreground mt-1">
                  O cliente com ID &ldquo;{clienteId}&rdquo; não existe no sistema.
                </p>
              </div>
            </div>
            <Link href="/clientes">
              <Button variant="outline">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Voltar para Clientes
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
          <Link href="/clientes">
            <Button variant="ghost" size="sm">
              <ArrowLeft className="h-4 w-4" />
            </Button>
          </Link>
          
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-3xl font-bold text-foreground">{cliente.nome}</h1>
              {!cliente.ativo && (
                <Badge variant="destructive">Inativo</Badge>
              )}
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <span>CNPJ: {cliente.cnpj}</span>
              {grupoEmpresarial && (
                <>
                  <span>•</span>
                  <span>Grupo: {grupoEmpresarial.nome}</span>
                </>
              )}
            </div>
          </div>
        </div>

        <div className="flex gap-2">
          {isGerente && (
            <Link href={`/clientes/${cliente.id}/editar`}>
              <Button variant="outline" size="sm">
                <Edit className="h-4 w-4 mr-2" />
                Editar
              </Button>
            </Link>
          )}
          <Button size="sm">
            <Plus className="h-4 w-4 mr-2" />
            Novo Local
          </Button>
        </div>
      </div>

      {/* Cards de Estatísticas */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Endereço */}
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Localização</p>
                <p className="text-2xl font-bold">{getNomeCidade(cliente.enderecoId)}</p>
                <p className="text-xs text-muted-foreground">{getSiglaEstado(cliente.enderecoId)}</p>
              </div>
              <MapPin className="h-8 w-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>

        {/* Locais */}
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Locais</p>
                <p className="text-2xl font-bold">{estatisticas.totalLocais}</p>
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
                  {estatisticas.equipamentosLivres} não associados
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

      {/* Informações do Cliente e Resumo */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Informações do Cliente */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                Informações do Cliente
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <Phone className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                    <div>
                      <span className="font-medium">Telefone:</span>
                      <p className="text-sm">{cliente.telefone}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <Mail className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                    <div>
                      <span className="font-medium">Email:</span>
                      <p className="text-sm truncate">{cliente.email}</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <div>
                    <span className="font-medium">CNPJ:</span>
                    <p className="text-sm">{cliente.cnpj}</p>
                  </div>
                  
                  {grupoEmpresarial && (
                    <div>
                      <span className="font-medium">Grupo Empresarial:</span>
                      <p className="text-sm">{grupoEmpresarial.nome}</p>
                    </div>
                  )}
                </div>
              </div>

              <div className="pt-4 border-t">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-muted-foreground">Cadastrado em:</span>
                    <p className="font-medium">{formatarData(cliente.createdAt)}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Última atualização:</span>
                    <p className="font-medium">{formatarData(cliente.updatedAt)}</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Resumo de Chamados */}
        <div>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5" />
                  Chamados
                </div>
                <Link href={`/chamados?cliente=${cliente.id}`}>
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
                  <Link href={`/chamados/novo?cliente=${cliente.id}`}>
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

      {/* Lista de Locais */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5" />
              Locais ({locaisDoCliente.length})
            </CardTitle>
            <Button size="sm">
              <Plus className="h-4 w-4 mr-2" />
              Adicionar Local
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          {locaisDoCliente.length === 0 ? (
            <div className="text-center py-8">
              <Users className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-medium text-foreground mb-2">
                Nenhum local cadastrado
              </h3>
              <p className="text-muted-foreground mb-4">
                Este cliente ainda não possui locais cadastrados no sistema.
              </p>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Adicionar primeiro local
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {locaisDoCliente.map((local) => {
                const tipoLocal = tiposLocal.find(t => t.id === local.tipoLocalId)
                const categoria = local.categoriaSuiteId ? categoriasSuite.find(c => c.id === local.categoriaSuiteId) : null
                const equipamentosNoLocal = equipamentosDoCliente.filter(e => e.localId === local.id)
                
                return (
                  <Card key={local.id} className="hover:shadow-md transition-shadow">
                    <CardContent className="pt-4">
                      <div className="space-y-3">
                        <div className="flex items-start justify-between">
                          <h4 className="font-medium text-foreground text-lg">
                            {tipoLocal?.nome || 'Local'} {local.numero}
                          </h4>
                          <div className="flex flex-col gap-1">
                            <Badge variant="outline" className="text-xs">
                              {tipoLocal?.nome || 'N/A'}
                            </Badge>
                            {categoria && (
                              <Badge variant="secondary" className="text-xs">
                                {categoria.nome}
                              </Badge>
                            )}
                          </div>
                        </div>
                        
                        <div className="text-sm text-muted-foreground space-y-1">
                          {local.descricao && (
                            <p className="line-clamp-2">
                              {local.descricao}
                            </p>
                          )}
                          <p className="flex items-center gap-1">
                            <Monitor className="h-3 w-3" />
                            {equipamentosNoLocal.length} equipamentos
                          </p>
                          {equipamentosNoLocal.length > 0 && (
                            <div className="text-xs">
                              {equipamentosNoLocal.slice(0, 2).map(eq => (
                                <div key={eq.id} className="truncate">
                                  • {eq.codigo}
                                </div>
                              ))}
                              {equipamentosNoLocal.length > 2 && (
                                <div className="text-muted-foreground">
                                  + {equipamentosNoLocal.length - 2} mais
                                </div>
                              )}
                            </div>
                          )}
                        </div>
                        
                        <div className="flex items-center justify-between pt-2">
                          <Badge variant={local.ativo ? 'default' : 'secondary'} className="text-xs">
                            {local.ativo ? 'Ativo' : 'Inativo'}
                          </Badge>
                          <div className="flex gap-1">
                            <Link href={`/clientes/${cliente.id}/locais/${local.id}`}>
                              <Button variant="ghost" size="sm" title="Ver detalhes">
                                <ExternalLink className="h-3 w-3" />
                              </Button>
                            </Link>
                            {isGerente && (
                              <Button variant="ghost" size="sm" title="Editar local">
                                <Settings className="h-3 w-3" />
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

      {/* Chamados Recentes */}
      {chamadosDoCliente.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <FileText className="h-5 w-5" />
                Chamados Recentes
              </div>
              <Link href={`/chamados?cliente=${cliente.id}`}>
                <Button variant="ghost" size="sm">
                  Ver Todos
                  <ExternalLink className="h-4 w-4 ml-2" />
                </Button>
              </Link>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {chamadosDoCliente
                .sort((a, b) => new Date(b.dataAbertura).getTime() - new Date(a.dataAbertura).getTime())
                .slice(0, 5)
                .map((chamado) => (
                  <Link 
                    key={chamado.id} 
                    href={`/chamados/${chamado.id}`}
                    className="block"
                  >
                    <div className="flex items-center justify-between p-3 rounded-lg hover:bg-muted/50 transition-colors">
                      <div className="flex-1">
                        <h4 className="font-medium text-sm line-clamp-1">{chamado.titulo}</h4>
                        <p className="text-xs text-muted-foreground">
                          {chamado.nomeContato} • {formatarData(chamado.dataAbertura)}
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
                ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
