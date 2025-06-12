'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useParams, useRouter } from 'next/navigation'
import { Cliente, Unidade } from '../../../../../types'
import { useRealData } from '../../../../../hooks/useRealData'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../../../../components/ui/card'
import { Button } from '../../../../../components/ui/button'
import { Badge } from '../../../../../components/ui/badge'
import { 
  ArrowLeft,
  Building2, 
  MapPin,
  Bed,
  Settings,
  Users,
  AlertCircle,
  Edit,
  Trash2,
  Plus,
  Eye,
  Calendar,
  Phone,
  Mail,
  ExternalLink
} from 'lucide-react'

export default function DetalhesUnidadePage() {
  const params = useParams()
  const router = useRouter()
  const { clientes, loading, error } = useRealData()
  const [cliente, setCliente] = useState<Cliente | null>(null)
  const [unidade, setUnidade] = useState<Unidade | null>(null)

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

  // Agrupar suítes por tipo
  const suitesPorTipo = unidade.suites.reduce((acc, suite) => {
    const tipo = suite.tipoSuite.nome
    if (!acc[tipo]) {
      acc[tipo] = []
    }
    acc[tipo].push(suite)
    return acc
  }, {} as Record<string, typeof unidade.suites>)

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link href={`/clientes/${cliente.id}/unidades`}>
          <Button variant="ghost" size="sm">
            <ArrowLeft className="h-4 w-4" />
          </Button>
        </Link>
        
        <div className="flex-1">
          <h1 className="text-3xl font-bold text-foreground">
            {unidade.nome}
          </h1>
          <p className="text-muted-foreground">
            Unidade do cliente {cliente.nome}
          </p>
        </div>

        <div className="flex gap-2">
          <Link href={`/clientes/${cliente.id}/unidades/${unidade.id}/suites`}>
            <Button variant="outline">
              <Bed className="h-4 w-4 mr-2" />
              Gerenciar Suítes
            </Button>
          </Link>
          <Link href={`/clientes/${cliente.id}/unidades/${unidade.id}/editar`}>
            <Button variant="outline">
              <Edit className="h-4 w-4 mr-2" />
              Editar
            </Button>
          </Link>
        </div>
      </div>

      {/* Informações da Unidade */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Informações Básicas */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Dados da Unidade */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Building2 className="h-5 w-5" />
                Informações da Unidade
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Nome</p>
                  <p className="text-lg font-medium">{unidade.nome}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Total de Suítes</p>
                  <p className="text-lg font-medium">{unidade.suites.length}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Endereço */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MapPin className="h-5 w-5" />
                Endereço
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <p className="text-lg">
                  {unidade.endereco.rua}, {unidade.endereco.numero}
                </p>
                <p className="text-muted-foreground">
                  {unidade.endereco.bairro}
                </p>
                <p className="text-muted-foreground">
                  {unidade.endereco.cidade} - {unidade.endereco.estado}
                </p>
                {unidade.endereco.cep !== '00000-000' && (
                  <p className="text-muted-foreground">
                    CEP: {unidade.endereco.cep}
                  </p>
                )}
              </div>
              
              <div className="mt-4">
                <Button variant="outline" size="sm">
                  <ExternalLink className="h-4 w-4 mr-2" />
                  Ver no Google Maps
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Tipos de Suítes */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bed className="h-5 w-5" />
                Distribuição de Suítes
              </CardTitle>
              <CardDescription>
                Tipos e quantidades de suítes nesta unidade
              </CardDescription>
            </CardHeader>
            <CardContent>
              {Object.keys(suitesPorTipo).length === 0 ? (
                <div className="text-center py-8">
                  <Bed className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-foreground mb-2">
                    Nenhuma suíte cadastrada
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    Esta unidade ainda não possui suítes configuradas.
                  </p>
                  <Link href={`/clientes/${cliente.id}/unidades/${unidade.id}/suites`}>
                    <Button>
                      <Plus className="h-4 w-4 mr-2" />
                      Adicionar Suítes
                    </Button>
                  </Link>
                </div>
              ) : (
                <div className="space-y-4">
                  {Object.entries(suitesPorTipo).map(([tipo, suites]) => (
                    <div key={tipo} className="flex items-center justify-between p-4 border rounded-lg">
                      <div>
                        <h4 className="font-medium">{tipo}</h4>
                        <p className="text-sm text-muted-foreground">
                          {suites[0].tipoSuite.descricao}
                        </p>
                      </div>
                      <div className="flex items-center gap-3">
                        <Badge variant="secondary">
                          {suites.length} {suites.length === 1 ? 'suíte' : 'suítes'}
                        </Badge>
                        <Button variant="ghost" size="sm">
                          <Eye className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

        </div>

        {/* Sidebar - Informações do Cliente */}
        <div className="space-y-6">
          
          {/* Dados do Cliente */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                Cliente
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <p className="font-medium">{cliente.nome}</p>
                <p className="text-sm text-muted-foreground">{cliente.cnpj}</p>
              </div>
              
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm">
                  <Phone className="h-4 w-4 text-muted-foreground" />
                  <span>{cliente.telefone}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Mail className="h-4 w-4 text-muted-foreground" />
                  <span className="truncate">{cliente.email}</span>
                </div>
              </div>

              <div className="pt-2">
                <Link href={`/clientes/${cliente.id}`}>
                  <Button variant="outline" size="sm" className="w-full">
                    Ver Cliente Completo
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>

          {/* Estatísticas */}
          <Card>
            <CardHeader>
              <CardTitle>Estatísticas</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center">
                  <p className="text-2xl font-bold text-blue-500">{unidade.suites.length}</p>
                  <p className="text-xs text-muted-foreground">Total Suítes</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-green-500">{Object.keys(suitesPorTipo).length}</p>
                  <p className="text-xs text-muted-foreground">Tipos Diferentes</p>
                </div>
              </div>
              
              <div className="text-center pt-2 border-t">
                <p className="text-lg font-bold text-purple-500">0</p>
                <p className="text-xs text-muted-foreground">Equipamentos</p>
              </div>
            </CardContent>
          </Card>

          {/* Ações Rápidas */}
          <Card>
            <CardHeader>
              <CardTitle>Ações Rápidas</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Link href={`/clientes/${cliente.id}/unidades/${unidade.id}/suites`}>
                <Button variant="ghost" size="sm" className="w-full justify-start">
                  <Bed className="h-4 w-4 mr-2" />
                  Gerenciar Suítes
                </Button>
              </Link>
              <Link href={`/clientes/${cliente.id}/unidades/${unidade.id}/editar`}>
                <Button variant="ghost" size="sm" className="w-full justify-start">
                  <Edit className="h-4 w-4 mr-2" />
                  Editar Unidade
                </Button>
              </Link>
              <Button variant="ghost" size="sm" className="w-full justify-start text-orange-600 hover:text-orange-700">
                <Settings className="h-4 w-4 mr-2" />
                Configurações
              </Button>
              <Button variant="ghost" size="sm" className="w-full justify-start text-red-600 hover:text-red-700">
                <Trash2 className="h-4 w-4 mr-2" />
                Excluir Unidade
              </Button>
            </CardContent>
          </Card>

        </div>
      </div>
    </div>
  )
}
