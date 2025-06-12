'use client'

import { useState, useEffect } from 'react'
import { Cliente, Unidade, Suite, TipoSuite } from '../../types'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card'
import { Button } from '../../components/ui/button'
import { Input } from '../../components/ui/input'
import { Label } from '../../components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../components/ui/select'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../../components/ui/dialog'
import { Badge } from '../../components/ui/badge'
import { 
  Building2, 
  Plus, 
  MapPin, 
  Bed, 
  Edit,
  Trash2,
  Search,
  Settings
} from 'lucide-react'

export default function UnidadesPage() {
  const [clientes, setClientes] = useState<Cliente[]>([])
  const [selectedCliente, setSelectedCliente] = useState<string>('')
  const [searchTerm, setSearchTerm] = useState('')
  const [loading, setLoading] = useState(true)
  const [newUnidadeOpen, setNewUnidadeOpen] = useState(false)
  const [newSuiteOpen, setNewSuiteOpen] = useState(false)
  const [selectedUnidadeId, setSelectedUnidadeId] = useState<string>('')

  const [newUnidade, setNewUnidade] = useState({
    nome: '',
    rua: '',
    numero: '',
    bairro: '',
    cidade: '',
    estado: '',
    cep: ''
  })

  const [newSuite, setNewSuite] = useState({
    numero: '',
    tipoSuiteId: ''
  })

  const tiposSuite: TipoSuite[] = [
    { id: '1', nome: 'Standard', descricao: 'Suíte básica' },
    { id: '2', nome: 'Luxo', descricao: 'Suíte premium' },
    { id: '3', nome: 'Presidencial', descricao: 'Suíte master' },
    { id: '4', nome: 'Hidro', descricao: 'Com hidromassagem' }
  ]

  useEffect(() => {
    const loadData = async () => {
      setLoading(true)
      
      await new Promise(resolve => setTimeout(resolve, 800))
      
      const mockClientes: Cliente[] = [
        {
          id: '1',
          nome: 'Grupo Getan',
          cnpj: '12.345.678/0001-90',
          telefone: '(62) 3288-1371',
          email: 'contato@grupogetan.com.br',
          endereco: 'R. 11-A, 20 - Jardim Helvecia, Aparecida de Goiânia - GO',
          unidades: [
            {
              id: '1',
              clienteId: '1',
              nome: 'Getan Goiânia Centro',
              endereco: {
                rua: 'Av. Goiás',
                numero: '1500',
                bairro: 'Centro',
                cidade: 'Goiânia',
                estado: 'GO',
                cep: '74023-010'
              },
              suites: [
                {
                  id: '1',
                  unidadeId: '1',
                  numero: '101',
                  tipoSuite: tiposSuite[0],
                  equipamentos: []
                },
                {
                  id: '2',
                  unidadeId: '1',
                  numero: '102',
                  tipoSuite: tiposSuite[1],
                  equipamentos: []
                },
                {
                  id: '3',
                  unidadeId: '1',
                  numero: '201',
                  tipoSuite: tiposSuite[2],
                  equipamentos: []
                }
              ]
            },
            {
              id: '2',
              clienteId: '1',
              nome: 'Getan Aparecida Norte',
              endereco: {
                rua: 'Av. Independência',
                numero: '800',
                bairro: 'Centro',
                cidade: 'Aparecida de Goiânia',
                estado: 'GO',
                cep: '74905-100'
              },
              suites: [
                {
                  id: '4',
                  unidadeId: '2',
                  numero: '101',
                  tipoSuite: tiposSuite[0],
                  equipamentos: []
                },
                {
                  id: '5',
                  unidadeId: '2',
                  numero: '102',
                  tipoSuite: tiposSuite[3],
                  equipamentos: []
                }
              ]
            }
          ]
        },
        {
          id: '2',
          nome: 'Rede Passion',
          cnpj: '98.765.432/0001-10',
          telefone: '(62) 3321-4567',
          email: 'contato@redepassion.com.br',
          endereco: 'Av. T-4, 300 - Setor Oeste, Goiânia - GO',
          unidades: [
            {
              id: '3',
              clienteId: '2',
              nome: 'Passion Setor Oeste',
              endereco: {
                rua: 'Av. T-4',
                numero: '300',
                bairro: 'Setor Oeste',
                cidade: 'Goiânia',
                estado: 'GO',
                cep: '74120-070'
              },
              suites: []
            }
          ]
        }
      ]
      
      setClientes(mockClientes)
      setLoading(false)
    }

    loadData()
  }, [])

  const selectedClienteData = clientes.find(c => c.id === selectedCliente)
  const filteredUnidades = selectedClienteData?.unidades.filter(unidade =>
    unidade.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
    unidade.endereco.cidade.toLowerCase().includes(searchTerm.toLowerCase())
  ) || []

  const handleCreateUnidade = () => {
    if (!selectedCliente || !newUnidade.nome || !newUnidade.cidade) return

    const novaUnidade: Unidade = {
      id: Date.now().toString(),
      clienteId: selectedCliente,
      nome: newUnidade.nome,
      endereco: {
        rua: newUnidade.rua,
        numero: newUnidade.numero,
        bairro: newUnidade.bairro,
        cidade: newUnidade.cidade,
        estado: newUnidade.estado,
        cep: newUnidade.cep
      },
      suites: []
    }

    setClientes(prev => prev.map(cliente => 
      cliente.id === selectedCliente 
        ? { ...cliente, unidades: [...cliente.unidades, novaUnidade] }
        : cliente
    ))

    setNewUnidade({
      nome: '',
      rua: '',
      numero: '',
      bairro: '',
      cidade: '',
      estado: '',
      cep: ''
    })
    setNewUnidadeOpen(false)
  }

  const handleCreateSuite = () => {
    if (!selectedUnidadeId || !newSuite.numero || !newSuite.tipoSuiteId) return

    const tipoSuite = tiposSuite.find(t => t.id === newSuite.tipoSuiteId)
    if (!tipoSuite) return

    const novaSuite: Suite = {
      id: Date.now().toString(),
      unidadeId: selectedUnidadeId,
      numero: newSuite.numero,
      tipoSuite,
      equipamentos: []
    }

    setClientes(prev => prev.map(cliente => ({
      ...cliente,
      unidades: cliente.unidades.map(unidade =>
        unidade.id === selectedUnidadeId
          ? { ...unidade, suites: [...unidade.suites, novaSuite] }
          : unidade
      )
    })))

    setNewSuite({ numero: '', tipoSuiteId: '' })
    setNewSuiteOpen(false)
    setSelectedUnidadeId('')
  }

  if (loading) {
    return (
      <div className="p-6">
        <div className="space-y-6">
          <div className="h-8 bg-muted rounded w-1/3 animate-pulse" />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {[...Array(4)].map((_, i) => (
              <Card key={i} className="animate-pulse">
                <CardHeader>
                  <div className="h-6 bg-muted rounded w-3/4" />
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
      </div>
    )
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Gerenciar Unidades/Suítes</h1>
        <p className="text-muted-foreground">
          Gerencie as unidades e suítes dos clientes
        </p>
      </div>

      {/* Seleção de Cliente */}
      <Card>
        <CardHeader>
          <CardTitle>Selecionar Cliente</CardTitle>
          <CardDescription>
            Escolha um cliente para gerenciar suas unidades e suítes
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Select value={selectedCliente} onValueChange={setSelectedCliente}>
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Selecione um cliente..." />
            </SelectTrigger>
            <SelectContent>
              {clientes.map(cliente => (
                <SelectItem key={cliente.id} value={cliente.id}>
                  {cliente.nome} - {cliente.unidades.length} unidade(s)
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </CardContent>
      </Card>

      {selectedCliente && selectedClienteData && (
        <>
          {/* Filtros e Ações */}
          <div className="flex items-center justify-between gap-4">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                placeholder="Buscar unidades..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>

            <Dialog open={newUnidadeOpen} onOpenChange={setNewUnidadeOpen}>
              <DialogTrigger asChild>
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  Nova Unidade
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl">
                <DialogHeader>
                  <DialogTitle>Nova Unidade</DialogTitle>
                  <DialogDescription>
                    Adicione uma nova unidade para {selectedClienteData.nome}
                  </DialogDescription>
                </DialogHeader>
                
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="nome-unidade">Nome da Unidade</Label>
                      <Input
                        id="nome-unidade"
                        value={newUnidade.nome}
                        onChange={(e) => setNewUnidade(prev => ({ ...prev, nome: e.target.value }))}
                        placeholder="Ex: Getan Centro"
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="cidade">Cidade</Label>
                      <Input
                        id="cidade"
                        value={newUnidade.cidade}
                        onChange={(e) => setNewUnidade(prev => ({ ...prev, cidade: e.target.value }))}
                        placeholder="Ex: Goiânia"
                      />
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="rua">Rua</Label>
                      <Input
                        id="rua"
                        value={newUnidade.rua}
                        onChange={(e) => setNewUnidade(prev => ({ ...prev, rua: e.target.value }))}
                        placeholder="Nome da rua"
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="numero">Número</Label>
                      <Input
                        id="numero"
                        value={newUnidade.numero}
                        onChange={(e) => setNewUnidade(prev => ({ ...prev, numero: e.target.value }))}
                        placeholder="123"
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="bairro">Bairro</Label>
                      <Input
                        id="bairro"
                        value={newUnidade.bairro}
                        onChange={(e) => setNewUnidade(prev => ({ ...prev, bairro: e.target.value }))}
                        placeholder="Centro"
                      />
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="estado">Estado</Label>
                      <Input
                        id="estado"
                        value={newUnidade.estado}
                        onChange={(e) => setNewUnidade(prev => ({ ...prev, estado: e.target.value }))}
                        placeholder="GO"
                        maxLength={2}
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="cep">CEP</Label>
                      <Input
                        id="cep"
                        value={newUnidade.cep}
                        onChange={(e) => setNewUnidade(prev => ({ ...prev, cep: e.target.value }))}
                        placeholder="74000-000"
                      />
                    </div>
                  </div>
                  
                  <div className="flex justify-end gap-2">
                    <Button variant="outline" onClick={() => setNewUnidadeOpen(false)}>
                      Cancelar
                    </Button>
                    <Button onClick={handleCreateUnidade}>
                      Criar Unidade
                    </Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </div>

          {/* Lista de Unidades */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredUnidades.map((unidade) => (
              <Card key={unidade.id}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="flex items-center gap-2">
                        <Building2 className="h-5 w-5" />
                        {unidade.nome}
                      </CardTitle>
                      <CardDescription className="flex items-center gap-1 mt-2">
                        <MapPin className="h-4 w-4" />
                        {unidade.endereco.cidade}, {unidade.endereco.estado}
                      </CardDescription>
                    </div>
                    
                    <Badge variant="secondary">
                      {unidade.suites.length} suíte(s)
                    </Badge>
                  </div>
                </CardHeader>
                
                <CardContent className="space-y-4">
                  <div className="text-sm text-muted-foreground">
                    {unidade.endereco.rua}, {unidade.endereco.numero}<br />
                    {unidade.endereco.bairro} - {unidade.endereco.cep}
                  </div>
                  
                  {/* Suítes */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <Label className="text-sm font-medium">Suítes</Label>
                      
                      <Dialog 
                        open={newSuiteOpen && selectedUnidadeId === unidade.id} 
                        onOpenChange={(open) => {
                          setNewSuiteOpen(open)
                          if (open) setSelectedUnidadeId(unidade.id)
                          else setSelectedUnidadeId('')
                        }}
                      >
                        <DialogTrigger asChild>
                          <Button size="sm" variant="outline">
                            <Plus className="h-4 w-4" />
                          </Button>
                        </DialogTrigger>
                        <DialogContent>
                          <DialogHeader>
                            <DialogTitle>Nova Suíte</DialogTitle>
                            <DialogDescription>
                              Adicione uma nova suíte em {unidade.nome}
                            </DialogDescription>
                          </DialogHeader>
                          
                          <div className="space-y-4">
                            <div className="space-y-2">
                              <Label htmlFor="numero-suite">Número da Suíte</Label>
                              <Input
                                id="numero-suite"
                                value={newSuite.numero}
                                onChange={(e) => setNewSuite(prev => ({ ...prev, numero: e.target.value }))}
                                placeholder="Ex: 101"
                              />
                            </div>
                            
                            <div className="space-y-2">
                              <Label htmlFor="tipo-suite">Tipo de Suíte</Label>
                              <Select 
                                value={newSuite.tipoSuiteId} 
                                onValueChange={(value) => setNewSuite(prev => ({ ...prev, tipoSuiteId: value }))}
                              >
                                <SelectTrigger>
                                  <SelectValue placeholder="Selecione o tipo..." />
                                </SelectTrigger>
                                <SelectContent>
                                  {tiposSuite.map(tipo => (
                                    <SelectItem key={tipo.id} value={tipo.id}>
                                      {tipo.nome} - {tipo.descricao}
                                    </SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                            </div>
                            
                            <div className="flex justify-end gap-2">
                              <Button variant="outline" onClick={() => {
                                setNewSuiteOpen(false)
                                setSelectedUnidadeId('')
                              }}>
                                Cancelar
                              </Button>
                              <Button onClick={handleCreateSuite}>
                                Criar Suíte
                              </Button>
                            </div>
                          </div>
                        </DialogContent>
                      </Dialog>
                    </div>
                    
                    {unidade.suites.length === 0 ? (
                      <div className="text-center py-4 border border-dashed rounded-lg">
                        <Bed className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
                        <p className="text-sm text-muted-foreground">
                          Nenhuma suíte cadastrada
                        </p>
                      </div>
                    ) : (
                      <div className="grid grid-cols-2 gap-2">
                        {unidade.suites.map((suite) => (
                          <div key={suite.id} className="flex items-center justify-between p-2 border rounded-lg">
                            <div className="flex items-center gap-2">
                              <Bed className="h-4 w-4 text-muted-foreground" />
                              <span className="text-sm font-medium">{suite.numero}</span>
                            </div>
                            <Badge variant="outline" className="text-xs">
                              {suite.tipoSuite.nome}
                            </Badge>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredUnidades.length === 0 && (
            <Card>
              <CardContent className="pt-6">
                <div className="text-center py-8">
                  <Building2 className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-foreground mb-2">
                    Nenhuma unidade encontrada
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    {searchTerm 
                      ? "Tente ajustar sua busca."
                      : `${selectedClienteData.nome} ainda não possui unidades cadastradas.`
                    }
                  </p>
                  {!searchTerm && (
                    <Button onClick={() => setNewUnidadeOpen(true)}>
                      <Plus className="h-4 w-4 mr-2" />
                      Adicionar Primeira Unidade
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          )}
        </>
      )}
    </div>
  )
}
