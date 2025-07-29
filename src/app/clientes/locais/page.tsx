'use client'

import { useState, useMemo } from 'react'
import Link from 'next/link'
import { clientes } from '../../../data/clientes'
import { categoriasSuite, locais, tiposLocal, equipamentos } from '../../../data/mock-data' // ✅ ADICIONADO: equipamentos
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
  MapPin, // ✅ MUDANÇA: Bed → MapPin (mais apropriado para locais)
  Eye,
  AlertCircle,
  Filter
} from 'lucide-react'

export default function LocaisPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCliente, setSelectedCliente] = useState<string>('')
  const [selectedTipoLocal, setSelectedTipoLocal] = useState<string>('') // ✅ NOVO: filtro por tipo de local
  const [selectedCategoria, setSelectedCategoria] = useState<string>('')
  const [selectedStatus, setSelectedStatus] = useState<string>('')

  // Obter cliente selecionado
  const clienteSelecionado = clientes.find(c => c.id === selectedCliente)
  
  // Obter locais do cliente selecionado
  const locaisDoCliente = useMemo(() => {
    if (!selectedCliente) return []
    return locais.filter(l => l.clienteId === selectedCliente)
  }, [selectedCliente])

  // Obter tipos de local usados pelos locais do cliente
  const tiposDoCliente = useMemo(() => {
    if (!selectedCliente) return []
    
    const tiposUsados = [...new Set(locaisDoCliente.map(l => l.tipoLocalId))]
    
    return tiposLocal.filter(tipo => 
      tiposUsados.includes(tipo.id) && tipo.ativo
    )
  }, [selectedCliente, locaisDoCliente])

  // Obter categorias de suite usadas (só para locais tipo Suite)
  const categoriasDoCliente = useMemo(() => {
    if (!selectedCliente) return []
    
    // Filtrar apenas locais do tipo Suite que têm categoria
    const locaisSuite = locaisDoCliente.filter(l => {
      const tipo = tiposLocal.find(t => t.id === l.tipoLocalId)
      return tipo?.nome === 'Suite' && l.categoriaSuiteId
    })
    
    const categoriasUsadas = [...new Set(locaisSuite.map(l => l.categoriaSuiteId).filter(Boolean))]
    
    return categoriasSuite.filter(cat => 
      categoriasUsadas.includes(cat.id)
    )
  }, [selectedCliente, locaisDoCliente])

  // Filtrar locais do cliente selecionado
  const filteredLocais = useMemo(() => {
    return locaisDoCliente.filter(local => {
      const tipoLocal = tiposLocal.find(t => t.id === local.tipoLocalId)
      const categoria = categoriasSuite.find(c => c.id === local.categoriaSuiteId)
      const categoriaNome = categoria?.nome || 'Sem categoria'
      const tipoNome = tipoLocal?.nome || 'Tipo desconhecido'
      
      const matchesSearch = local.numero.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           tipoNome.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           categoriaNome.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           (local.descricao && local.descricao.toLowerCase().includes(searchTerm.toLowerCase()))
      
      const matchesTipo = !selectedTipoLocal || selectedTipoLocal === 'todos' || local.tipoLocalId === selectedTipoLocal
      const matchesCategoria = !selectedCategoria || selectedCategoria === 'todas' || local.categoriaSuiteId === selectedCategoria
      const matchesStatus = !selectedStatus || selectedStatus === 'todos' || 
                           (selectedStatus === 'ativo' && local.ativo) ||
                           (selectedStatus === 'inativo' && !local.ativo)
      
      return matchesSearch && matchesTipo && matchesCategoria && matchesStatus
    })
  }, [locaisDoCliente, searchTerm, selectedTipoLocal, selectedCategoria, selectedStatus])

  // Estatísticas do cliente selecionado
  const totalLocais = locaisDoCliente.length
  const locaisAtivos = locaisDoCliente.filter(l => l.ativo).length
  const locaisInativos = locaisDoCliente.filter(l => !l.ativo).length
  
  // Calcular equipamentos corretamente
  const equipamentosDoCliente = useMemo(() => {
    if (!selectedCliente) return []
    return equipamentos.filter(e => e.clienteId === selectedCliente)
  }, [selectedCliente])
  
  const totalEquipamentos = equipamentosDoCliente.length

  // Verificar se o tipo selecionado é Suite (para mostrar filtro de categoria)
  const tipoSelecionadoEhSuite = useMemo(() => {
    if (!selectedTipoLocal || selectedTipoLocal === 'todos') return true // Mostrar se não há filtro
    const tipo = tiposLocal.find(t => t.id === selectedTipoLocal)
    return tipo?.nome === 'Suite'
  }, [selectedTipoLocal])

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
            <h1 className="text-3xl font-bold text-foreground">Gerenciar Locais</h1>
            <p className="text-muted-foreground">
              Selecione um cliente para visualizar e gerenciar seus locais
            </p>
          </div>
        </div>

        {selectedCliente && (
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Novo Local
          </Button>
        )}
      </div>

      {/* Seleção de Cliente */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Selecionar Cliente</CardTitle>
          <CardDescription>
            Escolha um cliente para gerenciar seus locais
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Select value={selectedCliente} onValueChange={setSelectedCliente}>
            <SelectTrigger>
              <SelectValue placeholder="Selecione um cliente..." />
            </SelectTrigger>
            <SelectContent>
              {clientes.filter(c => c.ativo).map(cliente => {
                const locaisCount = locais.filter(l => l.clienteId === cliente.id).length
                return (
                  <SelectItem key={cliente.id} value={cliente.id}>
                    <div className="flex items-center gap-2 w-full">
                      <Building2 className="h-4 w-4" />
                      <span className="flex-1">{cliente.nome}</span>
                      <Badge variant="secondary" className="ml-auto text-xs">
                        {locaisCount} locais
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
          {/* Filtros Avançados */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Filter className="h-5 w-5" />
                Filtros de Busca
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                {/* Campo de busca */}
                <div className="md:col-span-2">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                    <Input
                      placeholder="Buscar por número, tipo ou descrição..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>
                
                {/* Filtro por Tipo de Local */}
                <Select value={selectedTipoLocal} onValueChange={setSelectedTipoLocal}>
                  <SelectTrigger>
                    <SelectValue placeholder="Todos os tipos" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="todos">Todos os tipos</SelectItem>
                    {tiposDoCliente.map(tipo => (
                      <SelectItem key={tipo.id} value={tipo.id}>
                        <div className="flex items-center gap-2">
                          <MapPin className="h-3 w-3" />
                          {tipo.nome}
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                
                {/* Filtro por Categoria de Suite (só aparece se tipo Suite estiver selecionado ou não houver filtro) */}
                {tipoSelecionadoEhSuite && categoriasDoCliente.length > 0 && (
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
                )}

                {/* Filtro por Status */}
                <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                  <SelectTrigger>
                    <SelectValue placeholder="Todos os status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="todos">Todos os status</SelectItem>
                    <SelectItem value="ativo">Ativos</SelectItem>
                    <SelectItem value="inativo">Inativos</SelectItem>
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
                  
                  {/* Mostrar tipos de local disponíveis */}
                  {tiposDoCliente.length > 0 && (
                    <div className="flex gap-1 mt-2">
                      <span className="text-xs text-muted-foreground">Tipos de local:</span>
                      {tiposDoCliente.map(tipo => (
                        <Badge key={tipo.id} variant="outline" className="text-xs">
                          <MapPin className="h-3 w-3 mr-1" />
                          {tipo.nome}
                        </Badge>
                      ))}
                    </div>
                  )}
                  
                  {/* Mostrar categorias de suite se houver */}
                  {categoriasDoCliente.length > 0 && (
                    <div className="flex gap-1 mt-1">
                      <span className="text-xs text-muted-foreground">Categorias de suíte:</span>
                      {categoriasDoCliente.map(cat => (
                        <Badge key={cat.id} variant="secondary" className="text-xs">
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
                    <p className="text-sm font-medium text-muted-foreground">Total de Locais</p>
                    <p className="text-2xl font-bold">{totalLocais}</p>
                  </div>
                  <MapPin className="h-8 w-8 text-muted-foreground" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Locais Ativos</p>
                    <p className="text-2xl font-bold text-green-600">{locaisAtivos}</p>
                  </div>
                  <Users className="h-8 w-8 text-green-600" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Locais Inativos</p>
                    <p className="text-2xl font-bold text-red-600">{locaisInativos}</p>
                  </div>
                  <Users className="h-8 w-8 text-red-600" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Equipamentos</p>
                    <p className="text-2xl font-bold">{totalEquipamentos}</p>
                  </div>
                  <Monitor className="h-8 w-8 text-muted-foreground" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Lista de Locais */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold">Locais do Cliente</h3>
              <p className="text-sm text-muted-foreground">
                Mostrando {filteredLocais.length} de {totalLocais} locais
              </p>
            </div>

            {filteredLocais.map(local => {
              const tipoLocal = tiposLocal.find(t => t.id === local.tipoLocalId)
              const categoria = categoriasSuite.find(c => c.id === local.categoriaSuiteId)
              const categoriaNome = categoria?.nome || 'Sem categoria'
              const tipoNome = tipoLocal?.nome || 'Tipo desconhecido'
              const ehSuite = tipoLocal?.nome === 'Suite'
              
              // Buscar equipamentos deste local
              const equipamentosDoLocal = equipamentosDoCliente.filter(e => e.localId === local.id)
              
              return (
                <Card key={local.id} className="hover:shadow-md transition-shadow">
                  <CardContent className="pt-6">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h4 className="text-lg font-semibold">
                            {ehSuite ? 'Suíte' : tipoNome} {local.numero}
                          </h4>
                          <div className="flex gap-2">
                            <Badge variant={local.ativo ? 'default' : 'secondary'}>
                              {local.ativo ? 'Ativo' : 'Inativo'}
                            </Badge>
                            
                            <Badge variant="outline">
                              <MapPin className="h-3 w-3 mr-1" />
                              {tipoNome}
                            </Badge>
                            
                            {ehSuite && categoria && (
                              <Badge variant="outline">
                                {categoriaNome}
                              </Badge>
                            )}
                            
                            <Badge variant="outline">
                              <Monitor className="h-3 w-3 mr-1" />
                              {equipamentosDoLocal.length} equipamentos
                            </Badge>
                          </div>
                        </div>
                        
                        {local.descricao && (
                          <p className="text-muted-foreground mb-2">{local.descricao}</p>
                        )}
                        
                        {equipamentosDoLocal.length > 0 && (
                          <div className="text-xs text-muted-foreground mt-2">
                            <p className="font-medium mb-1">Equipamentos ({equipamentosDoLocal.length}):</p>
                            <div className="space-y-0.5">
                              {equipamentosDoLocal.slice(0, 3).map(eq => (
                                <div key={eq.id} className="flex items-center gap-1">
                                  <span className="w-1 h-1 bg-muted-foreground rounded-full"></span>
                                  <span className="truncate">{eq.codigo}</span>
                                  {eq.defeito && (
                                    <Badge variant="destructive" className="text-xs px-1 py-0">Defeito</Badge>
                                  )}
                                </div>
                              ))}
                              {equipamentosDoLocal.length > 3 && (
                                <div className="text-muted-foreground text-xs">
                                  + {equipamentosDoLocal.length - 3} equipamentos
                                </div>
                              )}
                            </div>
                          </div>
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

            {filteredLocais.length === 0 && totalLocais > 0 && (
              <Card>
                <CardContent className="pt-6">
                  <div className="text-center py-8">
                    <MapPin className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-lg font-semibold mb-2">Nenhum local encontrado</h3>
                    <p className="text-muted-foreground mb-4">
                      Não foram encontrados locais com os filtros aplicados.
                    </p>
                    <Button 
                      variant="outline" 
                      onClick={() => {
                        setSearchTerm('')
                        setSelectedTipoLocal('')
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

            {totalLocais === 0 && (
              <Card>
                <CardContent className="pt-6">
                  <div className="text-center py-8">
                    <AlertCircle className="h-12 w-12 text-orange-500 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold mb-2">Nenhum local cadastrado</h3>
                    <p className="text-muted-foreground mb-4">
                      Este cliente ainda não possui locais cadastrados no sistema.
                    </p>
                    <Button>
                      <Plus className="h-4 w-4 mr-2" />
                      Cadastrar Primeiro Local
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
                Escolha um cliente na lista acima para visualizar e gerenciar seus locais.
              </p>
              <div className="text-sm text-muted-foreground space-y-1">
                <p><strong>{clientes.filter(c => c.ativo).length}</strong> clientes ativos disponíveis</p>
                <p><strong>{locais.length}</strong> locais no total do sistema</p>
                <p><strong>{tiposLocal.filter(t => t.ativo).length}</strong> tipos de local disponíveis</p>
                <p><strong>{categoriasSuite.length}</strong> categorias de suíte disponíveis</p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}