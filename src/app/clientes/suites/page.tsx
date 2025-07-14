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
  Monitor,
  Edit,
  Trash2,
  Bed,
  Eye,
  AlertCircle
} from 'lucide-react'

export default function SuitesPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCliente, setSelectedCliente] = useState<string>('')
  const [selectedCategoria, setSelectedCategoria] = useState<string>('')
  const [selectedStatus, setSelectedStatus] = useState<string>('')

  // Obter cliente selecionado
  const clienteSelecionado = clientes.find(c => c.id === selectedCliente)
  
  // Obter suítes do cliente selecionado do array de suítes
  const suitesDoCliente = useMemo(() => {
    if (!selectedCliente) return []
    return suites.filter(s => s.clienteId === selectedCliente)
  }, [selectedCliente])

  // Obter categorias usadas pelas suítes do cliente
  const categoriasDoCliente = useMemo(() => {
    if (!selectedCliente) return []
    
    const categoriasUsadas = [...new Set(suitesDoCliente.map(s => s.categoriaSuiteId))]
    
    return categoriasSuite.filter(cat => 
      categoriasUsadas.includes(cat.id)
    )
  }, [selectedCliente, suitesDoCliente])

  // Filtrar suítes do cliente selecionado
  const filteredSuites = useMemo(() => {
    return suitesDoCliente.filter(suite => {
      const categoria = categoriasSuite.find(c => c.id === suite.categoriaSuiteId)
      const categoriaNome = categoria?.nome || 'Sem categoria'
      
      const matchesSearch = suite.numero.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           categoriaNome.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           (suite.descricao && suite.descricao.toLowerCase().includes(searchTerm.toLowerCase()))
      
      const matchesCategoria = !selectedCategoria || selectedCategoria === 'todas' || suite.categoriaSuiteId === selectedCategoria
      const matchesStatus = !selectedStatus || selectedStatus === 'todos' || 
                           (selectedStatus === 'ativo' && suite.ativo) ||
                           (selectedStatus === 'inativo' && !suite.ativo)
      
      return matchesSearch && matchesCategoria && matchesStatus
    })
  }, [suitesDoCliente, searchTerm, selectedCategoria, selectedStatus])

  // Estatísticas do cliente selecionado
  const totalSuites = suitesDoCliente.length
  const suitesAtivas = suitesDoCliente.filter(s => s.ativo).length
  const suitesInativas = suitesDoCliente.filter(s => !s.ativo).length
  const totalEquipamentos = suitesDoCliente.reduce((acc, suite) => acc + (suite.equipamentos?.length || 0), 0)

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
            <h1 className="text-3xl font-bold text-foreground">Gerenciar Suítes</h1>
            <p className="text-muted-foreground">
              Selecione um cliente para visualizar e gerenciar suas suítes
            </p>
          </div>
        </div>

        {selectedCliente && (
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Nova Suíte
          </Button>
        )}
      </div>

      {/* Seleção de Cliente */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Selecionar Cliente</CardTitle>
          <CardDescription>
            Escolha um cliente para gerenciar suas suítes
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
                return (
                  <SelectItem key={cliente.id} value={cliente.id}>
                    <div className="flex items-center gap-2 w-full">
                      <Building2 className="h-4 w-4" />
                      <span className="flex-1">{cliente.nome}</span>
                      <Badge variant="secondary" className="ml-auto text-xs">
                        {suitesCount} suítes
                      </Badge>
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
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="md:col-span-2">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                    <Input
                      placeholder="Buscar suítes por número, categoria ou descrição..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>
                
                <Select value={selectedCategoria} onValueChange={setSelectedCategoria}>
                  <SelectTrigger>
                    <SelectValue placeholder="Todas as categorias" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="todas">Todas as categorias</SelectItem>
                    {categoriasDoCliente.map(categoria => (
                      <SelectItem key={categoria.id} value={categoria.id}>
                        {categoria.nome}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                  <SelectTrigger>
                    <SelectValue placeholder="Todos os status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="todos">Todos os status</SelectItem>
                    <SelectItem value="ativo">Ativas</SelectItem>
                    <SelectItem value="inativo">Inativas</SelectItem>
                  </SelectContent>
                </Select>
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
                  {categoriasDoCliente.length > 0 && (
                    <div className="flex gap-1 mt-2">
                      <span className="text-xs text-muted-foreground">Categorias:</span>
                      {categoriasDoCliente.map(cat => (
                        <Badge key={cat.id} variant="outline" className="text-xs">
                          {cat.nome}
                        </Badge>
                      ))}
                    </div>
                  )}
                </div>
                <Badge variant="outline" className="text-sm">
                  <Building2 className="h-4 w-4 mr-1" />
                  Cliente Selecionado
                </Badge>
              </div>
            </CardContent>
          </Card>

          {/* Métricas */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Total de Suítes</p>
                    <p className="text-2xl font-bold">{totalSuites}</p>
                  </div>
                  <Bed className="h-8 w-8 text-muted-foreground" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Suítes Ativas</p>
                    <p className="text-2xl font-bold text-green-600">{suitesAtivas}</p>
                  </div>
                  <Users className="h-8 w-8 text-green-600" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Suítes Inativas</p>
                    <p className="text-2xl font-bold text-red-600">{suitesInativas}</p>
                  </div>
                  <Users className="h-8 w-8 text-red-600" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Categorias</p>
                    <p className="text-2xl font-bold">{categoriasDoCliente.length}</p>
                  </div>
                  <Monitor className="h-8 w-8 text-muted-foreground" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Lista de Suítes */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold">Suítes do Cliente</h3>
              <p className="text-sm text-muted-foreground">
                Mostrando {filteredSuites.length} de {totalSuites} suítes
              </p>
            </div>

            {filteredSuites.map(suite => {
              const categoria = categoriasSuite.find(c => c.id === suite.categoriaSuiteId)
              const categoriaNome = categoria?.nome || 'Sem categoria'
              
              return (
                <Card key={suite.id} className="hover:shadow-md transition-shadow">
                  <CardContent className="pt-6">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h4 className="text-lg font-semibold">Suíte {suite.numero}</h4>
                          <div className="flex gap-2">
                            <Badge variant={suite.ativo ? 'default' : 'secondary'}>
                              {suite.ativo ? 'Ativa' : 'Inativa'}
                            </Badge>
                            
                            <Badge variant="outline">
                              {categoriaNome}
                            </Badge>
                            
                            <Badge variant="outline">
                              <Monitor className="h-3 w-3 mr-1" />
                              {suite.equipamentos?.length || 0} equipamentos
                            </Badge>
                          </div>
                        </div>
                        
                        {suite.descricao && (
                          <p className="text-muted-foreground mb-2">{suite.descricao}</p>
                        )}
                        
                        {categoria && (
                          <p className="text-xs text-muted-foreground">
                            Categoria: {categoria.descricao}
                          </p>
                        )}
                      </div>

                      <div className="flex gap-2">
                        <Button variant="ghost" size="sm">
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm" className="text-destructive hover:text-destructive">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}

            {filteredSuites.length === 0 && totalSuites > 0 && (
              <Card>
                <CardContent className="pt-6">
                  <div className="text-center py-8">
                    <Bed className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-lg font-semibold mb-2">Nenhuma suíte encontrada</h3>
                    <p className="text-muted-foreground mb-4">
                      Não foram encontradas suítes com os filtros aplicados.
                    </p>
                    <Button 
                      variant="outline" 
                      onClick={() => {
                        setSearchTerm('')
                        setSelectedCategoria('')
                        setSelectedStatus('')
                      }}
                    >
                      Limpar Filtros
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}

            {totalSuites === 0 && (
              <Card>
                <CardContent className="pt-6">
                  <div className="text-center py-8">
                    <AlertCircle className="h-12 w-12 text-orange-500 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold mb-2">Nenhuma suíte cadastrada</h3>
                    <p className="text-muted-foreground mb-4">
                      Este cliente ainda não possui suítes cadastradas no sistema.
                    </p>
                    <Button>
                      <Plus className="h-4 w-4 mr-2" />
                      Cadastrar Primeira Suíte
                    </Button>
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
                Escolha um cliente na lista acima para visualizar e gerenciar suas suítes.
              </p>
              <div className="text-sm text-muted-foreground space-y-1">
                <p><strong>{clientes.filter(c => c.ativo).length}</strong> clientes ativos disponíveis</p>
                <p><strong>{suites.length}</strong> suítes no total do sistema</p>
                <p><strong>{categoriasSuite.length}</strong> categorias de suíte disponíveis</p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}