'use client'

import { useState, useEffect, useMemo } from 'react'
import Link from 'next/link'
import { Cliente, GrupoEmpresarial } from '@/types'
import { clientes, gruposEmpresariais, locais } from '@/data'
import { useAuth, ProtectedRoute } from '@/components/auth/auth-system'
import { HierarquiaSelector, useHierarquiaSelector } from '@/components/ui/hierarquia-selector'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { 
  Plus, 
  Search, 
  Building2, 
  Phone, 
  Mail, 
  MapPin,
  Users,
  Settings,
  AlertCircle,
  RefreshCw,
  Filter,
  X
} from 'lucide-react'

export default function ClientesPage() {
  return (
    <ProtectedRoute>
      <ClientesContent />
    </ProtectedRoute>
  )
}

function ClientesContent() {
  const { isGerente } = useAuth()
  const [clientesData, setClientesData] = useState<Cliente[]>(clientes)
  const [searchTerm, setSearchTerm] = useState('')
  const [grupoFiltro, setGrupoFiltro] = useState<string>('')
  const [statusFiltro, setStatusFiltro] = useState<string>('')
  const [loading, setLoading] = useState(false)

  // Filtrar clientes baseado nos critérios
  const clientesFiltrados = useMemo(() => {
    return clientesData.filter(cliente => {
      // Filtro de busca por texto
      const matchText = !searchTerm || 
        cliente.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
        cliente.cnpj.includes(searchTerm) ||
        cliente.telefone.includes(searchTerm) ||
        cliente.email.toLowerCase().includes(searchTerm.toLowerCase())

      // Filtro por grupo empresarial
      const matchGrupo = !grupoFiltro || grupoFiltro === '__todos__' || 
        (grupoFiltro === 'independentes' && !cliente.grupoEmpresarialId) ||
        cliente.grupoEmpresarialId === grupoFiltro

      // Filtro por status
      const matchStatus = !statusFiltro || statusFiltro === '__todos__' ||
        (statusFiltro === 'ativo' && cliente.ativo) ||
        (statusFiltro === 'inativo' && !cliente.ativo)

      return matchText && matchGrupo && matchStatus
    })
  }, [clientesData, searchTerm, grupoFiltro, statusFiltro])

  // Função para obter contagem de locais do cliente
  const getLocaisCount = (clienteId: string): number => {
    return locais.filter(l => l.clienteId === clienteId).length
  }

  // Função para obter nome do grupo empresarial
  const getNomeGrupo = (grupoId?: string): string => {
    if (!grupoId) return 'Independente'
    const grupo = gruposEmpresariais.find(g => g.id === grupoId)
    return grupo?.nome || 'Grupo não encontrado'
  }

  // Estatísticas dos clientes
  const estatisticas = useMemo(() => {
    const total = clientesData.length
    const ativos = clientesData.filter(c => c.ativo).length
    const comGrupo = clientesData.filter(c => c.grupoEmpresarialId).length
    const independentes = total - comGrupo
    // Calcular locais corretamente usando a função getLocaisCount
    const totalLocais = clientesData.reduce((acc, c) => acc + getLocaisCount(c.id), 0)

    return {
      total,
      ativos,
      comGrupo,
      independentes,
      totalLocais
    }
  }, [clientesData])

  // Limpar filtros
  const limparFiltros = () => {
    setSearchTerm('')
    setGrupoFiltro('__todos__')
    setStatusFiltro('__todos__')
  }

  const temFiltrosAtivos = searchTerm || (grupoFiltro && grupoFiltro !== '__todos__') || (statusFiltro && statusFiltro !== '__todos__')

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground flex items-center gap-2">
            <Building2 className="h-8 w-8" />
            Clientes
          </h1>
          <p className="text-muted-foreground mt-1">
            Gerencie todos os clientes e grupos empresariais ({clientesFiltrados.length} de {clientesData.length} exibidos)
          </p>
        </div>
        
        <div className="flex gap-2">
          <Link href="/grupos-empresariais">
            <Button variant="outline" className="gap-2">
              <Users className="h-4 w-4" />
              Grupos Empresariais
            </Button>
          </Link>
          {isGerente && (
            <Link href="/clientes/novo">
              <Button className="gap-2">
                <Plus className="h-4 w-4" />
                Novo Cliente
              </Button>
            </Link>
          )}
        </div>
      </div>

      {/* Estatísticas */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total</p>
                <p className="text-2xl font-bold">{estatisticas.total}</p>
              </div>
              <Building2 className="h-8 w-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Ativos</p>
                <p className="text-2xl font-bold text-green-600">{estatisticas.ativos}</p>
              </div>
              <Settings className="h-8 w-8 text-green-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Em Grupos</p>
                <p className="text-2xl font-bold text-purple-600">{estatisticas.comGrupo}</p>
              </div>
              <Users className="h-8 w-8 text-purple-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Independentes</p>
                <p className="text-2xl font-bold text-orange-600">{estatisticas.independentes}</p>
              </div>
              <Building2 className="h-8 w-8 text-orange-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Locais</p>
                <p className="text-2xl font-bold text-indigo-600">{estatisticas.totalLocais}</p>
              </div>
              <MapPin className="h-8 w-8 text-indigo-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filtros */}
      <Card>
        <CardContent className="p-4">
          <div className="space-y-4">
            {/* Linha 1: Busca */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                placeholder="Buscar por nome, CNPJ, telefone ou email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>

            {/* Linha 2: Filtros específicos */}
            <div className="flex flex-wrap gap-4 items-center">
              
              {/* Filtro por Grupo */}
              <div className="flex-1 min-w-[200px]">
                <Select value={grupoFiltro} onValueChange={setGrupoFiltro}>
                  <SelectTrigger>
                    <SelectValue placeholder="Filtrar por grupo..." />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="__todos__">Todos os grupos</SelectItem>
                    <SelectItem value="independentes">Clientes Independentes</SelectItem>
                    {gruposEmpresariais
                      .filter(g => g.ativo)
                      .map(grupo => (
                        <SelectItem key={grupo.id} value={grupo.id}>
                          {grupo.nome}
                        </SelectItem>
                      ))
                    }
                  </SelectContent>
                </Select>
              </div>

              {/* Filtro por Status */}
              <div className="flex-1 min-w-[150px]">
                <Select value={statusFiltro} onValueChange={setStatusFiltro}>
                  <SelectTrigger>
                    <SelectValue placeholder="Status..." />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="__todos__">Todos</SelectItem>
                    <SelectItem value="ativo">Apenas Ativos</SelectItem>
                    <SelectItem value="inativo">Apenas Inativos</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Botão limpar filtros */}
              {temFiltrosAtivos && (
                <Button variant="outline" onClick={limparFiltros}>
                  <X className="h-4 w-4 mr-2" />
                  Limpar Filtros
                </Button>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Lista de Clientes */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {clientesFiltrados.map((cliente) => (
          <Card key={cliente.id} className="hover:shadow-lg transition-all duration-200 hover:scale-[1.02]">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <CardTitle className="text-lg text-foreground line-clamp-1">
                    {cliente.nome}
                  </CardTitle>
                  <CardDescription className="mt-1">
                    CNPJ: {cliente.cnpj}
                  </CardDescription>
                  
                  {/* Grupo Empresarial */}
                  <div className="mt-2">
                    <Badge 
                      variant={cliente.grupoEmpresarialId ? 'default' : 'outline'}
                      className="text-xs"
                    >
                      {getNomeGrupo(cliente.grupoEmpresarialId)}
                    </Badge>
                  </div>
                </div>
                
                <div className="flex flex-col gap-1">
                  <Badge variant={cliente.ativo ? "default" : "secondary"}>
                    {cliente.ativo ? "Ativo" : "Inativo"}
                  </Badge>
                </div>
              </div>
            </CardHeader>
            
            <CardContent className="space-y-3">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Phone className="h-4 w-4 flex-shrink-0" />
                <span>{cliente.telefone}</span>
              </div>
              
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Mail className="h-4 w-4 flex-shrink-0" />
                <span className="truncate">{cliente.email}</span>
              </div>
              
              <div className="flex items-center gap-2 text-sm">
                <Building2 className="h-4 w-4 flex-shrink-0" />
                <span className="font-medium">
                  {getLocaisCount(cliente.id)} {getLocaisCount(cliente.id) === 1 ? 'local' : 'locais'}
                </span>
              </div>

              {/* Data de criação */}
              <div className="text-xs text-muted-foreground">
                Criado em {new Date(cliente.createdAt).toLocaleDateString('pt-BR')}
              </div>
              
              <div className="pt-2">
                <Link href={`/clientes/${cliente.id}`} className="block">
                  <Button variant="outline" size="sm" className="w-full">
                    Ver Detalhes
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Estado vazio */}
      {clientesFiltrados.length === 0 && !loading && (
        <Card>
          <CardContent className="pt-6">
            <div className="text-center py-8">
              <Building2 className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-medium text-foreground mb-2">
                {temFiltrosAtivos ? "Nenhum cliente encontrado" : "Nenhum cliente cadastrado"}
              </h3>
              <p className="text-muted-foreground mb-4">
                {temFiltrosAtivos 
                  ? "Tente ajustar os filtros de busca ou limpar todos os filtros."
                  : "Comece cadastrando seu primeiro cliente no sistema."
                }
              </p>
              
              <div className="flex gap-2 justify-center">
                {temFiltrosAtivos ? (
                  <Button onClick={limparFiltros} variant="outline">
                    <X className="h-4 w-4 mr-2" />
                    Limpar Filtros
                  </Button>
                ) : isGerente && (
                  <Link href="/clientes/novo">
                    <Button>
                      <Plus className="h-4 w-4 mr-2" />
                      Cadastrar Cliente
                    </Button>
                  </Link>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Resumo dos filtros ativos */}
      {temFiltrosAtivos && clientesFiltrados.length > 0 && (
        <Card className="bg-muted/50">
          <CardContent className="p-4">
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-2">
                <Filter className="h-4 w-4" />
                <span>
                  Exibindo {clientesFiltrados.length} de {clientesData.length} clientes
                </span>
                <span className="text-muted-foreground">
                  {searchTerm && `• Busca: "${searchTerm}"`}
                  {grupoFiltro && grupoFiltro !== '__todos__' && `• Grupo: ${grupoFiltro === 'independentes' ? 'Independentes' : getNomeGrupo(grupoFiltro)}`}
                  {statusFiltro && statusFiltro !== '__todos__' && `• Status: ${statusFiltro === 'ativo' ? 'Ativo' : 'Inativo'}`}
                </span>
              </div>
              <Button variant="ghost" size="sm" onClick={limparFiltros}>
                <X className="h-4 w-4 mr-1" />
                Limpar
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
