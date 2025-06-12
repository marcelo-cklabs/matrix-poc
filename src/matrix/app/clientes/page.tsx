'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Cliente } from '../types'
import { StatusDebugComponent } from '../components/StatusDebugComponent'
import { useRealData } from '../hooks/useRealData'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card'
import { Button } from '../components/ui/button'
import { Input } from '../components/ui/input'
import { Badge } from '../components/ui/badge'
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
  RefreshCw
} from 'lucide-react'

export default function ClientesPage() {
  const { clientes, loading, error } = useRealData()
  const [filteredClientes, setFilteredClientes] = useState<Cliente[]>([])
  const [searchTerm, setSearchTerm] = useState('')

  useEffect(() => {
    const filtered = clientes.filter(cliente =>
      cliente.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
      cliente.identificacao.includes(searchTerm) ||
      cliente.telefone.includes(searchTerm) ||
      cliente.email.toLowerCase().includes(searchTerm.toLowerCase())
    )
    setFilteredClientes(filtered)
  }, [searchTerm, clientes])

  // Calcular estatísticas
  const totalUnidades = clientes.reduce((total, cliente) => total + cliente.unidades.length, 0)
  const clientesAtivos = clientes.filter(c => c.unidades.length > 0).length

  if (error) {
    return (
      <div className="p-6">
        <Card className="border-destructive">
          <CardContent className="pt-6">
            <div className="flex items-center gap-3 text-destructive">
              <AlertCircle className="h-5 w-5" />
              <div>
                <h3 className="font-medium">Erro ao carregar dados</h3>
                <p className="text-sm text-muted-foreground mt-1">{error}</p>
              </div>
            </div>
            <Button 
              variant="outline" 
              className="mt-4" 
              onClick={() => window.location.reload()}
            >
              <RefreshCw className="h-4 w-4 mr-2" />
              Tentar Novamente
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  if (loading) {
    return (
      <div className="p-6 space-y-6">
        {/* Header Skeleton */}
        <div className="flex items-center justify-between">
          <div>
            <div className="h-8 bg-muted rounded w-48 mb-2" />
            <div className="h-4 bg-muted rounded w-64" />
          </div>
          <div className="h-10 bg-muted rounded w-32" />
        </div>

        {/* Filtros Skeleton */}
        <Card>
          <CardContent className="pt-6">
            <div className="h-10 bg-muted rounded" />
          </CardContent>
        </Card>

        {/* Métricas Skeleton */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => (
            <Card key={i}>
              <CardContent className="pt-6">
                <div className="h-8 bg-muted rounded w-12 mb-2" />
                <div className="h-4 bg-muted rounded w-20" />
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Cards Skeleton */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(9)].map((_, i) => (
            <Card key={i} className="animate-pulse">
              <CardHeader>
                <div className="h-6 bg-muted rounded w-3/4 mb-2" />
                <div className="h-4 bg-muted rounded w-1/2" />
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="h-4 bg-muted rounded w-full" />
                  <div className="h-4 bg-muted rounded w-2/3" />
                  <div className="h-4 bg-muted rounded w-1/2" />
                  <div className="h-8 bg-muted rounded w-full mt-4" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Clientes</h1>
          <p className="text-muted-foreground">
            Gerencie todos os clientes do sistema ({clientes.length} encontrados)
          </p>
        </div>
        
        <div className="flex gap-2">
          <Link href="/clientes/unidades">
            <Button variant="outline" className="gap-2">
              <Building2 className="h-4 w-4" />
              Gerenciar Unidades
            </Button>
          </Link>
          <Link href="/clientes/novo">
            <Button className="gap-2">
              <Plus className="h-4 w-4" />
              Novo Cliente
            </Button>
          </Link>
        </div>
      </div>

      {/* Status Debug */}
      <StatusDebugComponent />

      {/* Filtros */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                placeholder="Buscar por nome, identificação, telefone ou email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Métricas */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-2">
              <Users className="h-4 w-4 text-blue-500" />
              <div>
                <p className="text-2xl font-bold text-foreground">{clientes.length}</p>
                <p className="text-xs text-muted-foreground">Total de Clientes</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-2">
              <Building2 className="h-4 w-4 text-green-500" />
              <div>
                <p className="text-2xl font-bold text-foreground">{totalUnidades}</p>
                <p className="text-xs text-muted-foreground">Total de Unidades</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-2">
              <Settings className="h-4 w-4 text-orange-500" />
              <div>
                <p className="text-2xl font-bold text-foreground">{clientesAtivos}</p>
                <p className="text-xs text-muted-foreground">Clientes Ativos</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-purple-500" />
              <div>
                <p className="text-2xl font-bold text-foreground">{totalUnidades}</p>
                <p className="text-xs text-muted-foreground">Localização</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Lista de Clientes */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredClientes.map((cliente) => (
          <Card key={cliente.id} className="hover:shadow-lg transition-all duration-200 hover:scale-[1.02]">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <CardTitle className="text-lg text-foreground line-clamp-1">
                    {cliente.nome}
                  </CardTitle>
                  <CardDescription className="mt-1">
                    ID: {cliente.identificacao}
                  </CardDescription>
                </div>
                <Badge variant={cliente.unidades.length > 0 ? "default" : "secondary"}>
                  {cliente.unidades.length > 0 ? "Ativo" : "Inativo"}
                </Badge>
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
              
              <div className="flex items-start gap-2 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0" />
                <span className="line-clamp-2">{cliente.endereco}</span>
              </div>
              
              <div className="flex items-center gap-2 text-sm">
                <Building2 className="h-4 w-4 flex-shrink-0" />
                <span className="font-medium">
                  {cliente.unidades.length} {cliente.unidades.length === 1 ? 'unidade' : 'unidades'}
                </span>
                {cliente.unidades.length > 0 && (
                  <span className="text-muted-foreground text-xs">
                    em {new Set(cliente.unidades.map(u => u.endereco.estado)).size} estado(s)
                  </span>
                )}
              </div>
              
              <div className="flex gap-2 pt-2">
                <Link href={`/clientes/${cliente.id}`} className="flex-1">
                  <Button variant="outline" size="sm" className="w-full">
                    Ver Detalhes
                  </Button>
                </Link>
                <Link href={`/clientes/${cliente.id}/unidades`}>
                  <Button variant="ghost" size="sm" title="Gerenciar Unidades">
                    <Building2 className="h-4 w-4" />
                  </Button>
                </Link>
                <Link href={`/clientes/${cliente.id}/editar`}>
                  <Button variant="ghost" size="sm" title="Editar Cliente">
                    <Settings className="h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredClientes.length === 0 && !loading && (
        <Card>
          <CardContent className="pt-6">
            <div className="text-center py-8">
              <Users className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-medium text-foreground mb-2">
                {searchTerm ? "Nenhum cliente encontrado" : "Nenhum cliente cadastrado"}
              </h3>
              <p className="text-muted-foreground mb-4">
                {searchTerm 
                  ? "Tente ajustar sua busca ou limpar os filtros."
                  : "Os dados do sistema ainda não foram carregados ou não há clientes cadastrados."
                }
              </p>
              {!searchTerm && (
                <Link href="/clientes/novo">
                  <Button>
                    <Plus className="h-4 w-4 mr-2" />
                    Adicionar Cliente
                  </Button>
                </Link>
              )}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
