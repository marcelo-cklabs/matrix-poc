'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useParams, useRouter } from 'next/navigation'
import { Cliente, Unidade } from '../../../types'
import { useRealData } from '../../../hooks/useRealData'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../../components/ui/card'
import { Button } from '../../../components/ui/button'
import { Badge } from '../../../components/ui/badge'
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
  ExternalLink
} from 'lucide-react'

export default function ClienteDetailsPage() {
  const params = useParams()
  const router = useRouter()
  const { clientes, loading, error } = useRealData()
  const [cliente, setCliente] = useState<Cliente | null>(null)

  useEffect(() => {
    if (clientes.length > 0 && params.id) {
      const clienteEncontrado = clientes.find(c => c.id === params.id)
      if (clienteEncontrado) {
        setCliente(clienteEncontrado)
      } else {
        // Cliente não encontrado, redirecionar para lista
        setTimeout(() => router.push('/clientes'), 2000)
      }
    }
  }, [clientes, params.id, router])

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

        {/* Info Cards Skeleton */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <div className="h-6 bg-muted rounded w-32" />
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {[...Array(4)].map((_, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <div className="h-4 w-4 bg-muted rounded" />
                    <div className="h-4 bg-muted rounded flex-1" />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="h-6 bg-muted rounded w-32" />
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {[...Array(3)].map((_, i) => (
                  <div key={i} className="h-4 bg-muted rounded" />
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Unidades Skeleton */}
        <Card>
          <CardHeader>
            <div className="h-6 bg-muted rounded w-40" />
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {[...Array(3)].map((_, i) => (
                <Card key={i}>
                  <CardContent className="pt-4">
                    <div className="space-y-2">
                      <div className="h-5 bg-muted rounded w-3/4" />
                      <div className="h-4 bg-muted rounded w-full" />
                      <div className="h-4 bg-muted rounded w-2/3" />
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>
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

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link href="/clientes">
          <Button variant="ghost" size="sm">
            <ArrowLeft className="h-4 w-4" />
          </Button>
        </Link>
        
        <div className="flex-1">
          <h1 className="text-3xl font-bold text-foreground">{cliente.nome}</h1>
          <p className="text-muted-foreground">
            Detalhes do cliente e suas unidades
          </p>
        </div>

        <div className="flex gap-2">
          <Link href={`/clientes/${cliente.id}/editar`}>
            <Button variant="outline" size="sm">
              <Edit className="h-4 w-4 mr-2" />
              Editar
            </Button>
          </Link>
          <Link href={`/clientes/${cliente.id}/unidades/nova`}>
            <Button size="sm">
              <Plus className="h-4 w-4 mr-2" />
              Nova Unidade
            </Button>
          </Link>
        </div>
      </div>

      {/* Informações do Cliente */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5" />
              Informações do Cliente
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-3">
              <Phone className="h-4 w-4 text-muted-foreground flex-shrink-0" />
              <span className="font-medium">Telefone:</span>
              <span>{cliente.telefone}</span>
            </div>
            
            <div className="flex items-center gap-3">
              <Mail className="h-4 w-4 text-muted-foreground flex-shrink-0" />
              <span className="font-medium">Email:</span>
              <span className="truncate">{cliente.email}</span>
            </div>
            
            <div className="flex items-start gap-3">
              <MapPin className="h-4 w-4 text-muted-foreground flex-shrink-0 mt-0.5" />
              <div>
                <span className="font-medium">Endereço:</span>
                <p className="text-sm text-muted-foreground mt-1">{cliente.endereco}</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <span className="font-medium">Identificação:</span>
              <Badge variant="outline">{cliente.identificacao}</Badge>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Building2 className="h-5 w-5" />
              Resumo das Unidades
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="text-center py-4">
              <div className="text-3xl font-bold text-foreground mb-2">
                {cliente.unidades.length}
              </div>
              <p className="text-muted-foreground">
                {cliente.unidades.length === 1 ? 'Unidade cadastrada' : 'Unidades cadastradas'}
              </p>
            </div>
            
            {cliente.unidades.length > 0 && (
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Estados únicos:</span>
                  <span className="font-medium">
                    {new Set(cliente.unidades.map(u => u.endereco.estado)).size}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Cidades únicas:</span>
                  <span className="font-medium">
                    {new Set(cliente.unidades.map(u => u.endereco.cidade)).size}
                  </span>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Lista de Unidades */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <Building2 className="h-5 w-5" />
              Unidades ({cliente.unidades.length})
            </CardTitle>
            <Link href={`/clientes/${cliente.id}/unidades/nova`}>
              <Button size="sm">
                <Plus className="h-4 w-4 mr-2" />
                Adicionar Unidade
              </Button>
            </Link>
          </div>
        </CardHeader>
        <CardContent>
          {cliente.unidades.length === 0 ? (
            <div className="text-center py-8">
              <Building2 className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-medium text-foreground mb-2">
                Nenhuma unidade cadastrada
              </h3>
              <p className="text-muted-foreground mb-4">
                Este cliente ainda não possui unidades cadastradas no sistema.
              </p>
              <Link href={`/clientes/${cliente.id}/unidades/nova`}>
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  Adicionar primeira unidade
                </Button>
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {cliente.unidades.map((unidade) => (
                <Card key={unidade.id} className="hover:shadow-md transition-shadow">
                  <CardContent className="pt-4">
                    <div className="space-y-3">
                      <div className="flex items-start justify-between">
                        <h4 className="font-medium text-foreground line-clamp-1">
                          {unidade.nome}
                        </h4>
                        <Badge variant="secondary" className="text-xs">
                          {unidade.endereco.estado}
                        </Badge>
                      </div>
                      
                      <div className="text-sm text-muted-foreground space-y-1">
                        <p className="line-clamp-2">
                          {unidade.endereco.rua}, {unidade.endereco.numero}
                        </p>
                        <p>{unidade.endereco.bairro}</p>
                        <p>{unidade.endereco.cidade} - {unidade.endereco.estado}</p>
                      </div>
                      
                      <div className="flex items-center justify-between pt-2">
                        <span className="text-xs text-muted-foreground">
                          {unidade.suites.length} suítes
                        </span>
                        <div className="flex gap-1">
                          <Link href={`/clientes/${cliente.id}/unidades/${unidade.id}`}>
                            <Button variant="ghost" size="sm" title="Ver detalhes">
                              <ExternalLink className="h-3 w-3" />
                            </Button>
                          </Link>
                          <Link href={`/clientes/${cliente.id}/unidades/${unidade.id}/editar`}>
                            <Button variant="ghost" size="sm" title="Editar unidade">
                              <Settings className="h-3 w-3" />
                            </Button>
                          </Link>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
