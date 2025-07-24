'use client'

import { useState, useMemo } from 'react'
import Link from 'next/link'
import { clientes } from '../../../data/clientes'
import { categoriasSuite, suites } from '../../../data/mock-data'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../../components/ui/card'
import { Button } from '../../../components/ui/button'
import { Input } from '../../../components/ui/input'
import { Badge } from '../../../components/ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../../components/ui/select'
import { 
  ArrowLeft, 
  Plus, 
  Search, 
  Building2,
  Users,
  Edit,
  Trash2,
  Tag,
  AlertCircle,
  Bed
} from 'lucide-react'

export default function CategoriasSuitePage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCliente, setSelectedCliente] = useState<string>('')

  // Obter cliente selecionado
  const clienteSelecionado = clientes.find(c => c.id === selectedCliente)
  
  // Obter suítes do cliente selecionado
  const suitesDoCliente = useMemo(() => {
    if (!selectedCliente) return []
    return suites.filter(s => s.clienteId === selectedCliente)
  }, [selectedCliente])

  // Obter categorias usadas pelo cliente com contagem de suítes
  const categoriasDoCliente = useMemo(() => {
    if (!selectedCliente) return []
    
    const categoriasUsadas = [...new Set(suitesDoCliente.map(s => s.categoriaSuiteId))]
    
    return categoriasSuite
      .filter(cat => categoriasUsadas.includes(cat.id))
      .map(categoria => {
        const suitesAssociadas = suitesDoCliente.filter(s => s.categoriaSuiteId === categoria.id).length
        return {
          ...categoria,
          suitesAssociadas,
          clienteId: selectedCliente,
          clienteNome: clienteSelecionado?.nome || ''
        }
      })
  }, [selectedCliente, suitesDoCliente, clienteSelecionado])

  // Filtrar categorias
  const categoriasFiltradas = useMemo(() => {
    return categoriasDoCliente.filter(categoria => {
      const matchesSearch = categoria.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           categoria.descricao.toLowerCase().includes(searchTerm.toLowerCase())
      
      return matchesSearch
    })
  }, [categoriasDoCliente, searchTerm])

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href="/clientes">
            <Button variant="ghost" size="sm">
              <ArrowLeft className="h-4 w-4" />
            </Button>
          </Link>
          
          <div>
            <h1 className="text-3xl font-bold text-foreground">Categorias de Suíte</h1>
            <p className="text-muted-foreground">
              Selecione um cliente para visualizar suas categorias de suíte
            </p>
          </div>
        </div>

        {selectedCliente && (
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Nova Categoria
          </Button>
        )}
      </div>

      {/* Seleção de Cliente */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Selecionar Cliente</CardTitle>
          <CardDescription>
            Escolha um cliente para visualizar suas categorias de suíte
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Select value={selectedCliente} onValueChange={setSelectedCliente}>
            <SelectTrigger>
              <SelectValue placeholder="Selecione um cliente..." />
            </SelectTrigger>
            <SelectContent>
              {clientes.filter(c => c.ativo).map(cliente => {
                const suitesCount = suites.filter(s => s.clienteId === cliente.id).length
                const categoriasUsadas = [...new Set(suites.filter(s => s.clienteId === cliente.id).map(s => s.categoriaSuiteId))]
                const categoriasCount = categoriasUsadas.length
                
                return (
                  <SelectItem key={cliente.id} value={cliente.id}>
                    <div className="flex items-center gap-2 w-full">
                      <Building2 className="h-4 w-4" />
                      <span className="flex-1">{cliente.nome}</span>
                      <div className="flex gap-1">
                        <Badge variant="secondary" className="text-xs">
                          {categoriasCount} categorias
                        </Badge>
                        <Badge variant="outline" className="text-xs">
                          {suitesCount} suítes
                        </Badge>
                      </div>
                    </div>
                  </SelectItem>
                )
              })}
            </SelectContent>
          </Select>
        </CardContent>
      </Card>

      {/* Conteúdo quando cliente selecionado */}
      {selectedCliente && clienteSelecionado && (
        <>
          {/* Filtros */}
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-4">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                    <Input
                      placeholder="Buscar categorias por nome ou descrição..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Informações do Cliente */}
          <Card className="border-primary/20 bg-primary/5">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold text-foreground">{clienteSelecionado.nome}</h3>
                  <p className="text-sm text-muted-foreground">{clienteSelecionado.cnpj}</p>
                  <p className="text-sm text-muted-foreground mt-1">
                    {categoriasDoCliente.length} categorias • {suitesDoCliente.length} suítes
                  </p>
                </div>
                <Badge variant="outline" className="text-sm">
                  <Building2 className="h-4 w-4 mr-1" />
                  Cliente Selecionado
                </Badge>
              </div>
            </CardContent>
          </Card>

          {/* Resumo */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Categorias do Cliente</p>
                    <p className="text-2xl font-bold">{categoriasDoCliente.length}</p>
                  </div>
                  <Tag className="h-8 w-8 text-muted-foreground" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Total de Suítes</p>
                    <p className="text-2xl font-bold">{suitesDoCliente.length}</p>
                  </div>
                  <Bed className="h-8 w-8 text-muted-foreground" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Suítes por Categoria</p>
                    <p className="text-2xl font-bold">
                      {categoriasDoCliente.length > 0 
                        ? Math.round(suitesDoCliente.length / categoriasDoCliente.length)
                        : 0
                      }
                    </p>
                  </div>
                  <Users className="h-8 w-8 text-muted-foreground" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Lista de Categorias */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold">Categorias de Suíte do Cliente</h3>
              <p className="text-sm text-muted-foreground">
                Mostrando {categoriasFiltradas.length} de {categoriasDoCliente.length} categorias
              </p>
            </div>

            {categoriasFiltradas.map(categoria => (
              <Card key={categoria.id} className="hover:shadow-md transition-shadow">
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h4 className="text-lg font-semibold">{categoria.nome}</h4>
                        <div className="flex gap-2">
                          <Badge variant="outline">
                            <Tag className="h-3 w-3 mr-1" />
                            Categoria do Cliente
                          </Badge>
                          
                          <Badge variant="default">
                            <Bed className="h-3 w-3 mr-1" />
                            {categoria.suitesAssociadas} suítes
                          </Badge>
                        </div>
                      </div>
                      
                      <p className="text-muted-foreground mb-2">{categoria.descricao}</p>
                      
                      <div className="text-sm text-muted-foreground">
                        <span>Suítes usando esta categoria: </span>
                        <span className="font-medium">
                          {suitesDoCliente
                            .filter(s => s.categoriaSuiteId === categoria.id)
                            .map(s => s.numero)
                            .sort((a, b) => parseInt(a) - parseInt(b))
                            .join(', ')
                          }
                        </span>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Button variant="ghost" size="sm">
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        className="text-destructive hover:text-destructive"
                        disabled={categoria.suitesAssociadas > 0}
                        title={categoria.suitesAssociadas > 0 ? 'Não é possível excluir categoria com suítes associadas' : 'Excluir categoria'}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}

            {categoriasFiltradas.length === 0 && categoriasDoCliente.length > 0 && (
              <Card>
                <CardContent className="pt-6">
                  <div className="text-center py-8">
                    <Tag className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-lg font-semibold mb-2">Nenhuma categoria encontrada</h3>
                    <p className="text-muted-foreground mb-4">
                      Não foram encontradas categorias com os filtros aplicados.
                    </p>
                    <Button 
                      variant="outline" 
                      onClick={() => setSearchTerm('')}
                    >
                      Limpar Filtros
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}

            {categoriasDoCliente.length === 0 && (
              <Card>
                <CardContent className="pt-6">
                  <div className="text-center py-8">
                    <AlertCircle className="h-12 w-12 text-orange-500 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold mb-2">Nenhuma categoria em uso</h3>
                    <p className="text-muted-foreground mb-4">
                      Este cliente ainda não possui suítes cadastradas, portanto não há categorias em uso.
                    </p>
                    <div className="flex gap-2 justify-center">
                      <Link href="/clientes/suites">
                        <Button variant="outline">
                          <Bed className="h-4 w-4 mr-2" />
                          Gerenciar Suítes
                        </Button>
                      </Link>
                      <Button>
                        <Plus className="h-4 w-4 mr-2" />
                        Criar Primeira Categoria
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </>
      )}

      {/* Estado inicial - nenhum cliente selecionado */}
      {!selectedCliente && (
        <Card>
          <CardContent className="pt-6">
            <div className="text-center py-12">
              <Users className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-xl font-medium text-foreground mb-2">
                Selecione um Cliente
              </h3>
              <p className="text-muted-foreground mb-4">
                Escolha um cliente na lista acima para visualizar suas categorias de suíte.
              </p>
              <div className="text-sm text-muted-foreground space-y-1">
                <p><strong>{clientes.filter(c => c.ativo).length}</strong> clientes ativos disponíveis</p>
                <p><strong>{categoriasSuite.length}</strong> categorias de suíte no sistema</p>
                <p>Cada cliente pode usar diferentes categorias para organizar suas suítes</p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}