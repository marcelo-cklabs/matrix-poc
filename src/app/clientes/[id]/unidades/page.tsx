'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useParams, useRouter } from 'next/navigation'
import { Cliente, Unidade } from '../../../types'
import { useRealData } from '../../../hooks/useRealData'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../../components/ui/card'
import { Button } from '../../../components/ui/button'
import { Input } from '../../../components/ui/input'
import { Badge } from '../../../components/ui/badge'
import { 
  ArrowLeft,
  Building2, 
  MapPin,
  Search,
  Plus,
  Settings,
  Bed,
  AlertCircle,
  Edit,
  ExternalLink,
  Filter
} from 'lucide-react'

export default function UnidadesManagementPage() {
  const params = useParams()
  const router = useRouter()
  const { clientes, loading, error } = useRealData()
  const [cliente, setCliente] = useState<Cliente | null>(null)
  const [filteredUnidades, setFilteredUnidades] = useState<Unidade[]>([])
  const [searchTerm, setSearchTerm] = useState('')
  const [estadoFilter, setEstadoFilter] = useState('')

  useEffect(() => {
    if (clientes.length > 0 && params.id) {
      const clienteEncontrado = clientes.find(c => c.id === params.id)
      if (clienteEncontrado) {
        setCliente(clienteEncontrado)
      } else {
        setTimeout(() => router.push('/clientes'), 2000)
      }
    }
  }, [clientes, params.id, router])

  useEffect(() => {
    if (cliente) {
      let filtered = cliente.unidades.filter(unidade =>
        unidade.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
        unidade.endereco.cidade.toLowerCase().includes(searchTerm.toLowerCase()) ||
        unidade.endereco.bairro.toLowerCase().includes(searchTerm.toLowerCase())
      )

      if (estadoFilter) {
        filtered = filtered.filter(unidade => unidade.endereco.estado === estadoFilter)
      }

      setFilteredUnidades(filtered)
    }
  }, [cliente, searchTerm, estadoFilter])

  if (loading) {
    return (
      <div className="p-6 space-y-6">
        {/* Header Skeleton */}
        <div className="flex items-center gap-4">
          <div className="h-10 w-10 bg-muted rounded" />
          <div>
            <div className="h-8 bg-muted rounded w-64 mb-2" />
            <div className="h-4 bg-muted rounded w-48" />
          </div>
        </div>

        {/* Filtros Skeleton */}
        <Card>
          <CardContent className="pt-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="h-10 bg-muted rounded" />
              <div className="h-10 bg-muted rounded" />
              <div className="h-10 bg-muted rounded" />
            </div>
          </CardContent>
        </Card>

        {/* Cards Skeleton */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => (
            <Card key={i} className="animate-pulse">
              <CardHeader>
                <div className="h-6 bg-muted rounded w-3/4 mb-2" />
                <div className="h-4 bg-muted rounded w-1/2" />
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="h-4 bg-muted rounded w-full" />
                  <div className="h-4 bg-muted rounded w-2/3" />
                  <div className="h-8 bg-muted rounded w-full mt-4" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    )
  }

  if (error || !cliente) {
    return (
      <div className="p-6">
        <Card className="border-destructive">
          <CardContent className="pt-6">
            <div className="flex items-center gap-3 text-destructive mb-4">
              <AlertCircle className="h-5 w-5" />
              <div>
                <h3 className="font-medium">
                  {error ? 'Erro ao carregar dados' : 'Cliente não encontrado'}
                </h3>
                <p className="text-sm text-muted-foreground mt-1">
                  {error || 'O cliente solicitado não existe ou não pôde ser carregado.'}
                </p>
              </div>
            </div>
            <div className="flex gap-2">
              <Link href="/clientes">
                <Button variant="outline">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Voltar para Clientes
                </Button>
              </Link>
              {error && (
                <Button onClick={() => window.location.reload()}>
                  Tentar Novamente
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  // Estados únicos para o filtro
  const estadosUnicos = [...new Set(cliente.unidades.map(u => u.endereco.estado))].sort()

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link href={`/clientes/${cliente.id}`}>
          <Button variant="ghost" size="sm">
            <ArrowLeft className="h-4 w-4" />
          </Button>
        </Link>
        
        <div className="flex-1">
          <h1 className="text-3xl font-bold text-foreground">
            Unidades - {cliente.nome}
          </h1>
          <p className="text-muted-foreground">
            Gerencie todas as unidades deste cliente ({cliente.unidades.length} encontradas)
          </p>
        </div>

        <Link href={`/clientes/${cliente.id}/unidades/nova`}>
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Nova Unidade
          </Button>
        </Link>
      </div>

      {/* Filtros */}
      <Card>
        <CardContent className="pt-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                placeholder="Buscar por nome, cidade ou bairro..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <select
                value={estadoFilter}
                onChange={(e) => setEstadoFilter(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-input bg-background rounded-md focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent"
              >
                <option value="">Todos os estados</option>
                {estadosUnicos.map(estado => (
                  <option key={estado} value={estado}>{estado}</option>
                ))}
              </select>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground whitespace-nowrap">
                {filteredUnidades.length} de {cliente.unidades.length} unidades
              </span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Estatísticas Rápidas */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-2">
              <Building2 className="h-4 w-4 text-blue-500" />
              <div>
                <p className="text-2xl font-bold text-foreground">{cliente.unidades.length}</p>
                <p className="text-xs text-muted-foreground">Total de Unidades</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-green-500" />
              <div>
                <p className="text-2xl font-bold text-foreground">{estadosUnicos.length}</p>
                <p className="text-xs text-muted-foreground">Estados</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-purple-500" />
              <div>
                <p className="text-2xl font-bold text-foreground">
                  {new Set(cliente.unidades.map(u => u.endereco.cidade)).size}
                </p>
                <p className="text-xs text-muted-foreground">Cidades</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-2">
              <Bed className="h-4 w-4 text-orange-500" />
              <div>
                <p className="text-2xl font-bold text-foreground">
                  {cliente.unidades.reduce((total, u) => total + u.suites.length, 0)}
                </p>
                <p className="text-xs text-muted-foreground">Total de Suítes</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Lista de Unidades */}
      {filteredUnidades.length === 0 ? (
        <Card>
          <CardContent className="pt-6">
            <div className="text-center py-8">
              <Building2 className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-medium text-foreground mb-2">
                {searchTerm || estadoFilter ? 'Nenhuma unidade encontrada' : 'Nenhuma unidade cadastrada'}
              </h3>
              <p className="text-muted-foreground mb-4">
                {searchTerm || estadoFilter 
                  ? 'Tente ajustar os filtros de busca para encontrar unidades.'
                  : 'Este cliente ainda não possui unidades cadastradas no sistema.'
                }
              </p>
              {!searchTerm && !estadoFilter && (
                <Link href={`/clientes/${cliente.id}/unidades/nova`}>
                  <Button>
                    <Plus className="h-4 w-4 mr-2" />
                    Adicionar primeira unidade
                  </Button>
                </Link>
              )}
            </div>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredUnidades.map((unidade) => (
            <Card key={unidade.id} className="hover:shadow-lg transition-all duration-200 hover:scale-[1.02]">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <CardTitle className="text-lg text-foreground line-clamp-1">
                      {unidade.nome}
                    </CardTitle>
                    <CardDescription className="mt-1">
                      {unidade.endereco.cidade} - {unidade.endereco.estado}
                    </CardDescription>
                  </div>
                  <Badge variant="secondary">
                    {unidade.endereco.estado}
                  </Badge>
                </div>
              </CardHeader>
              
              <CardContent className="space-y-3">
                <div className="flex items-start gap-2 text-sm text-muted-foreground">
                  <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0" />
                  <div className="space-y-1">
                    <p className="line-clamp-1">
                      {unidade.endereco.rua}, {unidade.endereco.numero}
                    </p>
                    <p className="text-xs">
                      {unidade.endereco.bairro}
                    </p>
                    <p className="text-xs">
                      {unidade.endereco.cidade} - {unidade.endereco.estado}
                    </p>
                    {unidade.endereco.cep !== '00000-000' && (
                      <p className="text-xs">CEP: {unidade.endereco.cep}</p>
                    )}
                  </div>
                </div>
                
                <div className="flex items-center gap-2 text-sm">
                  <Bed className="h-4 w-4 flex-shrink-0" />
                  <span className="font-medium">
                    {unidade.suites.length} {unidade.suites.length === 1 ? 'suíte' : 'suítes'}
                  </span>
                </div>
                
                <div className="flex gap-2 pt-2">
                  <Link href={`/clientes/${cliente.id}/unidades/${unidade.id}`} className="flex-1">
                    <Button variant="outline" size="sm" className="w-full">
                      Ver Detalhes
                    </Button>
                  </Link>
                  <Link href={`/clientes/${cliente.id}/unidades/${unidade.id}/suites`}>
                    <Button variant="ghost" size="sm" title="Gerenciar Suítes">
                      <Bed className="h-4 w-4" />
                    </Button>
                  </Link>
                  <Link href={`/clientes/${cliente.id}/unidades/${unidade.id}/editar`}>
                    <Button variant="ghost" size="sm" title="Editar Unidade">
                      <Settings className="h-4 w-4" />
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
