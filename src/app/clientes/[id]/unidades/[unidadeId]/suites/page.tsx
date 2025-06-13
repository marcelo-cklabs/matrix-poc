'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useParams, useRouter } from 'next/navigation'
import { Cliente, Unidade, Suite } from '../../../../../../types'
import { useRealData } from '../../../../../../hooks/useRealData'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../../../../../components/ui/card'
import { Button } from '../../../../../../components/ui/button'
import { Input } from '../../../../../../components/ui/input'
import { Badge } from '../../../../../../components/ui/badge'
import { 
  ArrowLeft,
  Building2, 
  Bed,
  Search,
  Plus,
  Settings,
  AlertCircle,
  Edit,
  ExternalLink,
  Filter,
  Grid,
  List,
  Wifi,
  Tv,
  Phone,
  Car
} from 'lucide-react'

export default function GerenciarSuitesPage() {
  const params = useParams()
  const router = useRouter()
  const { clientes, loading, error } = useRealData()
  const [cliente, setCliente] = useState<Cliente | null>(null)
  const [unidade, setUnidade] = useState<Unidade | null>(null)
  const [filteredSuites, setFilteredSuites] = useState<Suite[]>([])
  const [searchTerm, setSearchTerm] = useState('')
  const [tipoFilter, setTipoFilter] = useState('')
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')

  useEffect(() => {
    if (clientes.length > 0 && params.id && params.unidadeId) {
      const clienteEncontrado = clientes.find(c => c.id === params.id)
      if (clienteEncontrado) {
        setCliente(clienteEncontrado)
        const unidadeEncontrada = clienteEncontrado.unidades.find(u => u.id === params.unidadeId)
        if (unidadeEncontrada) {
          setUnidade(unidadeEncontrada)
        } else {
          setTimeout(() => router.push(`/clientes/${params.id}/unidades`), 2000)
        }
      } else {
        setTimeout(() => router.push('/clientes'), 2000)
      }
    }
  }, [clientes, params.id, params.unidadeId, router])

  useEffect(() => {
    if (unidade) {
      let filtered = unidade.suites.filter(suite =>
        suite.numero.toLowerCase().includes(searchTerm.toLowerCase()) ||
        suite.tipoSuite.nome.toLowerCase().includes(searchTerm.toLowerCase())
      )

      if (tipoFilter) {
        filtered = filtered.filter(suite => suite.tipoSuite.nome === tipoFilter)
      }

      // Ordenar por número da suíte
      filtered.sort((a, b) => {
        const numA = parseInt(a.numero) || 0
        const numB = parseInt(b.numero) || 0
        return numA - numB
      })

      setFilteredSuites(filtered)
    }
  }, [unidade, searchTerm, tipoFilter])

  if (loading) {
    return (
      <div className="p-6 space-y-6">
        {/* Header Skeleton */}
        <div className="flex items-center gap-4">
          <div className="h-10 w-10 bg-muted rounded animate-pulse" />
          <div>
            <div className="h-8 bg-muted rounded w-64 mb-2 animate-pulse" />
            <div className="h-4 bg-muted rounded w-48 animate-pulse" />
          </div>
        </div>

        {/* Filtros Skeleton */}
        <Card>
          <CardContent className="pt-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="h-10 bg-muted rounded animate-pulse" />
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Cards Skeleton */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {[...Array(12)].map((_, i) => (
            <Card key={i} className="animate-pulse">
              <CardHeader>
                <div className="h-6 bg-muted rounded w-3/4 mb-2" />
                <div className="h-4 bg-muted rounded w-1/2" />
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="h-4 bg-muted rounded w-full" />
                  <div className="h-8 bg-muted rounded w-full mt-4" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    )
  }

  if (error || !cliente || !unidade) {
    return (
      <div className="p-6">
        <Card className="border-destructive">
          <CardContent className="pt-6">
            <div className="flex items-center gap-3 text-destructive mb-4">
              <AlertCircle className="h-5 w-5" />
              <div>
                <h3 className="font-medium">
                  {error ? 'Erro ao carregar dados' : 'Unidade não encontrada'}
                </h3>
                <p className="text-sm text-muted-foreground mt-1">
                  {error || 'A unidade solicitada não existe ou não pôde ser carregada.'}
                </p>
              </div>
            </div>
            <div className="flex gap-2">
              <Link href={`/clientes/${params.id}/unidades`}>
                <Button variant="outline">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Voltar para Unidades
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

  // Tipos únicos para o filtro
  const tiposUnicos = [...new Set(unidade.suites.map(s => s.tipoSuite.nome))].sort()

  // Estatísticas
  const suitesPorTipo = unidade.suites.reduce((acc, suite) => {
    const tipo = suite.tipoSuite.nome
    acc[tipo] = (acc[tipo] || 0) + 1
    return acc
  }, {} as Record<string, number>)

  const equipamentosTotal = unidade.suites.reduce((total, suite) => total + suite.equipamentos.length, 0)

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link href={`/clientes/${cliente.id}/unidades/${unidade.id}`}>
          <Button variant="ghost" size="sm">
            <ArrowLeft className="h-4 w-4" />
          </Button>
        </Link>
        
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <Building2 className="h-6 w-6 text-muted-foreground" />
            <h1 className="text-3xl font-bold text-foreground">
              Suítes - {unidade.nome}
            </h1>
          </div>
          <p className="text-muted-foreground">
            {cliente.nome} • {unidade.suites.length} suítes cadastradas
          </p>
        </div>

        <div className="flex gap-2">
          <Button variant="outline" onClick={() => setViewMode(viewMode === 'grid' ? 'list' : 'grid')}>
            {viewMode === 'grid' ? <List className="h-4 w-4" /> : <Grid className="h-4 w-4" />}
          </Button>
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Nova Suíte
          </Button>
        </div>
      </div>

      {/* Filtros */}
      <Card>
        <CardContent className="pt-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                placeholder="Buscar por número ou tipo..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <select
                value={tipoFilter}
                onChange={(e) => setTipoFilter(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-input bg-background rounded-md focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent"
              >
                <option value="">Todos os tipos</option>
                {tiposUnicos.map(tipo => (
                  <option key={tipo} value={tipo}>{tipo}</option>
                ))}
              </select>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground whitespace-nowrap">
                {filteredSuites.length} de {unidade.suites.length} suítes
              </span>
            </div>

            <div className="flex gap-2">
              <Button variant="outline" size="sm">
                Exportar Lista
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Estatísticas Rápidas */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
        <Card>
          <CardContent className="pt-4">
            <div className="flex items-center gap-2">
              <Bed className="h-4 w-4 text-blue-500" />
              <div>
                <p className="text-lg font-bold text-foreground">{unidade.suites.length}</p>
                <p className="text-xs text-muted-foreground">Total Suítes</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="pt-4">
            <div className="flex items-center gap-2">
              <Settings className="h-4 w-4 text-green-500" />
              <div>
                <p className="text-lg font-bold text-foreground">{equipamentosTotal}</p>
                <p className="text-xs text-muted-foreground">Equipamentos</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="pt-4">
            <div className="flex items-center gap-2">
              <Grid className="h-4 w-4 text-purple-500" />
              <div>
                <p className="text-lg font-bold text-foreground">{tiposUnicos.length}</p>
                <p className="text-xs text-muted-foreground">Tipos</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Mostrar os 3 tipos mais comuns */}
        {Object.entries(suitesPorTipo)
          .sort(([,a], [,b]) => b - a)
          .slice(0, 3)
          .map(([tipo, quantidade], index) => (
            <Card key={tipo}>
              <CardContent className="pt-4">
                <div className="flex items-center gap-2">
                  <div className={`h-3 w-3 rounded-full ${
                    index === 0 ? 'bg-orange-500' : 
                    index === 1 ? 'bg-cyan-500' : 'bg-pink-500'
                  }`} />
                  <div>
                    <p className="text-lg font-bold text-foreground">{quantidade}</p>
                    <p className="text-xs text-muted-foreground truncate">{tipo}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
      </div>

      {/* Lista/Grid de Suítes */}
      {filteredSuites.length === 0 ? (
        <Card>
          <CardContent className="pt-6">
            <div className="text-center py-8">
              <Bed className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-medium text-foreground mb-2">
                {searchTerm || tipoFilter ? 'Nenhuma suíte encontrada' : 'Nenhuma suíte cadastrada'}
              </h3>
              <p className="text-muted-foreground mb-4">
                {searchTerm || tipoFilter 
                  ? 'Tente ajustar os filtros de busca para encontrar suítes.'
                  : 'Esta unidade ainda não possui suítes cadastradas no sistema.'
                }
              </p>
              {!searchTerm && !tipoFilter && (
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  Adicionar primeira suíte
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      ) : (
        <div className={
          viewMode === 'grid' 
            ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
            : "space-y-4"
        }>
          {filteredSuites.map((suite) => (
            viewMode === 'grid' ? (
              // Vista em Grid
              <Card key={suite.id} className="hover:shadow-lg transition-all duration-200 hover:scale-[1.02]">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle className="text-lg text-foreground flex items-center gap-2">
                        <Bed className="h-4 w-4" />
                        Suíte {suite.numero}
                      </CardTitle>
                      <CardDescription className="mt-1">
                        {suite.tipoSuite.nome}
                      </CardDescription>
                    </div>
                    <Badge 
                      variant="secondary"
                      className={
                        suite.tipoSuite.nome === 'Presidencial' ? 'bg-yellow-100 text-yellow-800' :
                        suite.tipoSuite.nome === 'Luxo' ? 'bg-purple-100 text-purple-800' :
                        suite.tipoSuite.nome === 'Hidro' ? 'bg-blue-100 text-blue-800' :
                        'bg-gray-100 text-gray-800'
                      }
                    >
                      {suite.tipoSuite.nome}
                    </Badge>
                  </div>
                </CardHeader>
                
                <CardContent className="space-y-3">
                  <p className="text-sm text-muted-foreground">
                    {suite.tipoSuite.descricao}
                  </p>
                  
                  <div className="flex items-center gap-2 text-sm">
                    <Settings className="h-4 w-4 flex-shrink-0" />
                    <span className="font-medium">
                      {suite.equipamentos.length} {suite.equipamentos.length === 1 ? 'equipamento' : 'equipamentos'}
                    </span>
                  </div>
                  
                  <div className="flex gap-2 pt-2">
                    <Button variant="outline" size="sm" className="flex-1">
                      Ver Detalhes
                    </Button>
                    <Button variant="ghost" size="sm" title="Editar Suíte">
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm" title="Configurações">
                      <Settings className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ) : (
              // Vista em Lista
              <Card key={suite.id} className="hover:shadow-md transition-shadow">
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-2">
                        <Bed className="h-5 w-5 text-muted-foreground" />
                        <div>
                          <h3 className="font-medium">Suíte {suite.numero}</h3>
                          <p className="text-sm text-muted-foreground">{suite.tipoSuite.descricao}</p>
                        </div>
                      </div>
                      
                      <Badge 
                        variant="secondary"
                        className={
                          suite.tipoSuite.nome === 'Presidencial' ? 'bg-yellow-100 text-yellow-800' :
                          suite.tipoSuite.nome === 'Luxo' ? 'bg-purple-100 text-purple-800' :
                          suite.tipoSuite.nome === 'Hidro' ? 'bg-blue-100 text-blue-800' :
                          'bg-gray-100 text-gray-800'
                        }
                      >
                        {suite.tipoSuite.nome}
                      </Badge>
                      
                      <div className="flex items-center gap-1 text-sm text-muted-foreground">
                        <Settings className="h-4 w-4" />
                        <span>{suite.equipamentos.length}</span>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Button variant="outline" size="sm">
                        Ver Detalhes
                      </Button>
                      <Button variant="ghost" size="sm" title="Editar">
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm" title="Configurações">
                        <Settings className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          ))}
        </div>
      )}
    </div>
  )
}
