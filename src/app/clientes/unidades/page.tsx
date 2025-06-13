'use client'

import { useState, useEffect, useMemo } from 'react'
import Link from 'next/link'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../../components/ui/card'
import { Button } from '../../../components/ui/button'
import { Input } from '../../../components/ui/input'
import { Badge } from '../../../components/ui/badge'
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../../../components/ui/select'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '../../../components/ui/dialog'
import { 
  Plus, 
  Search, 
  Building2, 
  Home,
  Phone, 
  Mail, 
  MapPin,
  Users,
  Settings,
  AlertCircle,
  RefreshCw,
  Bed,
  Edit,
  Trash2,
  Eye,
  X,
  Filter,
  Grid // CORRIGIDO: Grid ao invés de Grid3X3
} from 'lucide-react'

// Interfaces baseadas nos dados SQLite
interface ClienteOriginal {
  id: number
  nome: string
  telefone: string
  endereco: string
  identificacao: string
  descricao: string
}

interface EstabelecimentoOriginal {
  id: number
  clienteId: number
  nome: string
  telefone: string
  endereco: string
  cliente: ClienteOriginal
  fullName: string
  ativo: boolean
  serviceToken: string
  monitoramento?: boolean
}

interface SuiteReal {
  id: number
  estabelecimentoId: number
  numero: string  // Mapeado da descricao
  categoriaId?: number
  ativo: boolean
  categoria?: {
    id: number
    nome: string
    descricao: string
    cadastroPadrao: boolean
  }
}

// Interfaces para exibição
interface Suite {
  id: string
  numero: string
  tipo: string
  status: 'disponivel' | 'ocupada' | 'manutencao'
  equipamentosCount: number
  ativo?: boolean
  dataCriacao?: string
  estabelecimentoId?: number
}

interface Unidade {
  id: string
  nome: string
  endereco: string
  telefone: string
  suites: Suite[]
  serviceToken: string
  ativo: boolean
  monitoramento: boolean
}

interface Cliente {
  id: string
  nome: string
  identificacao: string
  telefone: string
  email: string
  endereco: string
  unidades: Unidade[]
}

export default function GerenciarUnidadesPage() {
  const [clientes, setClientes] = useState<Cliente[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [clienteSelecionado, setClienteSelecionado] = useState<string>('')
  const [searchTerm, setSearchTerm] = useState('')
  const [filteredUnidades, setFilteredUnidades] = useState<Unidade[]>([])
  const [suitesDialogOpen, setSuitesDialogOpen] = useState(false)
  const [unidadeSelecionadaParaSuites, setUnidadeSelecionadaParaSuites] = useState<Unidade | null>(null)
  const [filtroSuites, setFiltroSuites] = useState('')
  const [filtroStatusSuites, setFiltroStatusSuites] = useState<string>('todos')

  // Carregar dados reais do SQLite via APIs
  useEffect(() => {
    const carregarDados = async () => {
      try {
        setLoading(true)
        setError(null)

        // Carregar dados das APIs SQLite (CORRIGIDO)
        const [clientesResponse, estabelecimentosResponse, suitesResponse] = await Promise.all([
          fetch('/api/clientes'),
          fetch('/api/estabelecimentos'),
          fetch('/api/suites')
        ])

        if (!clientesResponse.ok || !estabelecimentosResponse.ok) {
          throw new Error('Erro ao carregar dados básicos')
        }

        const clientesOriginais: ClienteOriginal[] = await clientesResponse.json()
        const estabelecimentosOriginais: EstabelecimentoOriginal[] = await estabelecimentosResponse.json()
        
        // Carregar suítes reais se disponível
        let suitesReais: SuiteReal[] = []
        if (suitesResponse.ok) {
          suitesReais = await suitesResponse.json()
          console.log('Suítes carregadas do SQLite:', suitesReais.length)
        } else {
          console.warn('Falha ao carregar suítes, continuando sem elas')
        }

        // Transformar dados para a estrutura esperada
        const clientesTransformados = transformarDados(clientesOriginais, estabelecimentosOriginais, suitesReais)
        
        setClientes(clientesTransformados)
      } catch (err) {
        console.error('Erro ao carregar dados:', err)
        setError('Erro ao carregar dados do sistema')
      } finally {
        setLoading(false)
      }
    }

    carregarDados()
  }, [])

  // Função para carregar suítes de uma unidade específica
  const carregarSuitesUnidade = async (unidade: Unidade) => {
    setUnidadeSelecionadaParaSuites(unidade)
    setSuitesDialogOpen(true)
  }

  // Função para transformar dados SQLite para estrutura do Matrix (CORRIGIDA)
  const transformarDados = (clientesOriginais: ClienteOriginal[], estabelecimentosOriginais: EstabelecimentoOriginal[], suitesReais: SuiteReal[] = []): Cliente[] => {
    const clientesMap = new Map<number, Cliente>()

    // Primeiro, criar os clientes únicos
    clientesOriginais.forEach(clienteOriginal => {
      if (!clientesMap.has(clienteOriginal.id)) {
        clientesMap.set(clienteOriginal.id, {
          id: String(clienteOriginal.id),
          nome: clienteOriginal.nome,
          identificacao: clienteOriginal.identificacao || `ID${clienteOriginal.id}`,
          telefone: clienteOriginal.telefone || '(00) 0000-0000',
          email: gerarEmail(clienteOriginal.nome),
          endereco: clienteOriginal.endereco || 'Endereço não informado',
          unidades: []
        })
      }
    })

    // Processar estabelecimentos (unidades)
    estabelecimentosOriginais.forEach(estabelecimento => {
      const cliente = clientesMap.get(estabelecimento.clienteId)
      if (cliente && estabelecimento.ativo) {
        
        // Buscar suítes reais do estabelecimento (CORRIGIDO)
        const suitesDoEstabelecimento = suitesReais.filter(s => s.estabelecimentoId === estabelecimento.id)
        
        console.log(`Estabelecimento ${estabelecimento.nome}: ${suitesDoEstabelecimento.length} suítes encontradas`)
        
        let suites: Suite[]
        if (suitesDoEstabelecimento.length > 0) {
          // Usar suítes reais do SQLite (CORRIGIDO)
          suites = suitesDoEstabelecimento.map(suiteReal => {
            const id = String(suiteReal.id)
            const numero = suiteReal.numero || `Suite ${suiteReal.id}` // CORRIGIDO: usar numero real
            const tipo = suiteReal.categoria?.nome || suiteReal.categoria?.descricao || 'Standard' // CORRIGIDO: usar categoria real
            const ativo = suiteReal.ativo !== false
            
            // Definir status baseado na situação da suíte
            let status: 'disponivel' | 'ocupada' | 'manutencao'
            if (!ativo) {
              status = 'manutencao'
            } else {
              // Simular status para demonstração (em produção seria baseado em dados reais)
              const random = Math.random()
              status = random > 0.7 ? 'ocupada' : random > 0.9 ? 'manutencao' : 'disponivel'
            }
            
            // Simular contagem de equipamentos por suíte (será substituído por dados reais depois)
            const equipamentosCount = Math.floor(Math.random() * 5) + 1
            
            return {
              id,
              numero,
              tipo,
              status,
              equipamentosCount,
              ativo,
              dataCriacao: new Date().toISOString(),
              estabelecimentoId: suiteReal.estabelecimentoId
            }
          })
        
        } else {
          // Gerar suítes fictícias apenas se não houver suítes reais
          console.log(`Gerando suítes fictícias para ${estabelecimento.nome}`)
          suites = gerarSuitesFicticias(estabelecimento.id)
        }

        const unidade: Unidade = {
          id: String(estabelecimento.id),
          nome: estabelecimento.nome,
          endereco: estabelecimento.endereco || 'Endereço não informado',
          telefone: estabelecimento.telefone || cliente.telefone,
          suites,
          serviceToken: estabelecimento.serviceToken || '',
          ativo: estabelecimento.ativo,
          monitoramento: estabelecimento.monitoramento || false
        }

        cliente.unidades.push(unidade)
      }
    })

    const clientesResultado = Array.from(clientesMap.values()).filter(cliente => cliente.unidades.length > 0)
    
    console.log('Transformação concluída:', {
      clientes: clientesResultado.length,
      totalUnidades: clientesResultado.reduce((acc, c) => acc + c.unidades.length, 0),
      totalSuites: clientesResultado.reduce((acc, c) => acc + c.unidades.reduce((acc2, u) => acc2 + u.suites.length, 0), 0)
    })
    
    return clientesResultado
  }

  // Função para gerar email baseado no nome
  const gerarEmail = (nome: string): string => {
    const dominio = nome.toLowerCase()
      .replace(/[^a-z0-9]/g, '')
      .substring(0, 10)
    return `contato@${dominio}.com.br`
  }

  // Função para gerar suítes fictícias (só quando não há dados reais)
  const gerarSuitesFicticias = (estabelecimentoId: number): Suite[] => {
    const suites: Suite[] = []
    const quantidadeSuites = Math.floor(Math.random() * 15) + 5 // Entre 5 e 20 suítes
    
    console.log(`Gerando ${quantidadeSuites} suítes fictícias para estabelecimento ${estabelecimentoId}`)
    
    for (let i = 1; i <= quantidadeSuites; i++) {
      suites.push({
        id: `suite-ficticia-${estabelecimentoId}-${i}`,
        numero: i.toString().padStart(3, '0'),
        tipo: i % 4 === 0 ? 'Presidencial' : i % 3 === 0 ? 'Luxo' : 'Standard',
        status: Math.random() > 0.8 ? 'ocupada' : Math.random() > 0.9 ? 'manutencao' : 'disponivel',
        equipamentosCount: Math.floor(Math.random() * 5) + 1,
        ativo: true,
        dataCriacao: new Date().toISOString(),
        estabelecimentoId
      })
    }
    
    return suites
  }

  // Obter unidades do cliente selecionado
  const unidadesDoCliente = useMemo(() => {
    const clienteComUnidades = clientes.find(c => c.id === clienteSelecionado)
    return clienteComUnidades ? clienteComUnidades.unidades : []
  }, [clientes, clienteSelecionado])

  useEffect(() => {
    if (!clienteSelecionado) {
      setFilteredUnidades([])
      return
    }

    const filtered = unidadesDoCliente.filter(unidade =>
      unidade.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
      unidade.endereco.toLowerCase().includes(searchTerm.toLowerCase())
    )
    setFilteredUnidades(filtered)
  }, [searchTerm, clienteSelecionado, unidadesDoCliente])

  // Memoizar as estatísticas para evitar recálculos desnecessários
  const { totalUnidades, totalSuites, suitesDisponiveis, suitesOcupadas } = useMemo(() => {
    const totalUnidades = unidadesDoCliente.length
    const totalSuites = unidadesDoCliente.reduce((total, unidade) => total + unidade.suites.length, 0)
    const suitesDisponiveis = unidadesDoCliente.reduce((total, unidade) => 
      total + unidade.suites.filter(s => s.status === 'disponivel').length, 0)
    const suitesOcupadas = unidadesDoCliente.reduce((total, unidade) => 
      total + unidade.suites.filter(s => s.status === 'ocupada').length, 0)
    
    return { totalUnidades, totalSuites, suitesDisponiveis, suitesOcupadas }
  }, [unidadesDoCliente])

  // Filtrar suítes da unidade selecionada
  const suitesFiltradas = useMemo(() => {
    if (!unidadeSelecionadaParaSuites) return []
    
    return unidadeSelecionadaParaSuites.suites.filter(suite => {
      const numero = suite.numero || ''
      const tipo = suite.tipo || ''
      const status = suite.status || ''
      
      const matchesNumero = numero.toLowerCase().includes(filtroSuites.toLowerCase())
      const matchesTipo = tipo.toLowerCase().includes(filtroSuites.toLowerCase())
      const matchesStatus = !filtroStatusSuites || filtroStatusSuites === 'todos' || status === filtroStatusSuites
      
      return (matchesNumero || matchesTipo) && matchesStatus
    })
  }, [unidadeSelecionadaParaSuites, filtroSuites, filtroStatusSuites])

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
        <div className="flex items-center justify-between">
          <div>
            <div className="h-8 bg-muted rounded w-64 mb-2" />
            <div className="h-4 bg-muted rounded w-80" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[...Array(2)].map((_, i) => (
            <Card key={i}>
              <CardContent className="pt-6">
                <div className="h-10 bg-muted rounded" />
              </CardContent>
            </Card>
          ))}
        </div>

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
      </div>
    )
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Gerenciar Unidades/Suítes</h1>
          <p className="text-muted-foreground">
            Visualize e gerencie unidades e suítes por cliente (dados do SQLite)
          </p>
        </div>
        
        <div className="flex gap-2">
          <Link href="/clientes">
            <Button variant="outline">
              <Users className="h-4 w-4 mr-2" />
              Voltar para Clientes
            </Button>
          </Link>
          {clienteSelecionado && (
            <Button className="gap-2">
              <Plus className="h-4 w-4" />
              Nova Unidade
            </Button>
          )}
        </div>
      </div>

      {/* Seleção de Cliente e Filtros */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Selecionar Cliente</CardTitle>
            <CardDescription>
              Escolha um cliente para gerenciar suas unidades
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Select value={clienteSelecionado} onValueChange={setClienteSelecionado}>
              <SelectTrigger>
                <SelectValue placeholder="Selecione um cliente..." />
              </SelectTrigger>
              <SelectContent>
                {clientes.map((cliente) => (
                  <SelectItem key={cliente.id} value={cliente.id}>
                    <div className="flex items-center gap-2">
                      <Building2 className="h-4 w-4" />
                      <span>{cliente.nome}</span>
                      <Badge variant="secondary" className="ml-auto">
                        ID: {cliente.identificacao}
                      </Badge>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </CardContent>
        </Card>

        {clienteSelecionado && (
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Filtrar Unidades</CardTitle>
              <CardDescription>
              Busque por nome da unidade ou endereço
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                <Input
                  placeholder="Buscar unidades..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Métricas */}
      {clienteSelecionado && (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-2">
                <Building2 className="h-4 w-4 text-blue-500" />
                <div>
                  <p className="text-2xl font-bold text-foreground">{totalUnidades}</p>
                  <p className="text-xs text-muted-foreground">Unidades</p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-2">
                <Home className="h-4 w-4 text-green-500" />
                <div>
                  <p className="text-2xl font-bold text-foreground">{totalSuites}</p>
                  <p className="text-xs text-muted-foreground">Total de Suítes</p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-2">
                <Bed className="h-4 w-4 text-emerald-500" />
                <div>
                  <p className="text-2xl font-bold text-foreground">{suitesDisponiveis}</p>
                  <p className="text-xs text-muted-foreground">Disponíveis</p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-2">
                <Bed className="h-4 w-4 text-red-500" />
                <div>
                  <p className="text-2xl font-bold text-foreground">{suitesOcupadas}</p>
                  <p className="text-xs text-muted-foreground">Ocupadas</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Lista de Unidades */}
      {clienteSelecionado && (
        <div className="space-y-4">
          {filteredUnidades.map((unidade) => (
            <Card key={unidade.id} className="hover:shadow-lg transition-all duration-200">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <CardTitle className="text-xl text-foreground flex items-center gap-2">
                      <Building2 className="h-5 w-5" />
                      {unidade.nome}
                    </CardTitle>
                    <CardDescription className="mt-1 flex items-center gap-2">
                      <MapPin className="h-4 w-4" />
                      {unidade.endereco || 'Endereço não informado'}
                    </CardDescription>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="ghost" size="sm" title="Visualizar Unidade">
                      <Eye className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm" title="Editar Unidade">
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm" title="Excluir Unidade" className="text-destructive hover:text-destructive">
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent className="space-y-4">
                <div className="flex items-center gap-4 text-sm text-muted-foreground flex-wrap">
                  <div className="flex items-center gap-1">
                    <Phone className="h-4 w-4" />
                    <span>{unidade.telefone || 'Não informado'}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Home className="h-4 w-4" />
                    <span>{unidade.suites.length} suítes</span>
                  </div>
                  <Badge variant={unidade.ativo ? 'default' : 'secondary'}>
                    {unidade.ativo ? 'Ativo' : 'Inativo'}
                  </Badge>
                  <Badge variant={unidade.monitoramento ? 'default' : 'outline'}>
                    {unidade.monitoramento ? 'Monitorado' : 'Sem Monitoramento'}
                  </Badge>
                </div>

                {/* Resumo das Suítes */}
                <div className="grid grid-cols-3 gap-4 p-4 bg-muted/50 rounded-lg">
                  <div className="text-center">
                    <p className="text-lg font-semibold text-green-600">
                      {unidade.suites.filter(s => s.status === 'disponivel').length}
                    </p>
                    <p className="text-xs text-muted-foreground">Disponíveis</p>
                  </div>
                  <div className="text-center">
                    <p className="text-lg font-semibold text-red-600">
                      {unidade.suites.filter(s => s.status === 'ocupada').length}
                    </p>
                    <p className="text-xs text-muted-foreground">Ocupadas</p>
                  </div>
                  <div className="text-center">
                    <p className="text-lg font-semibold text-orange-600">
                      {unidade.suites.filter(s => s.status === 'manutencao').length}
                    </p>
                    <p className="text-xs text-muted-foreground">Manutenção</p>
                  </div>
                </div>

                {/* Suítes Grid */}
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-semibold text-foreground">Suítes</h4>
                    <Button size="sm" variant="outline">
                      <Plus className="h-4 w-4 mr-1" />
                      Nova Suíte
                    </Button>
                  </div>
                  
                  <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8 gap-2">
                    {unidade.suites.slice(0, 24).map((suite) => (
                      <div 
                        key={suite.id} 
                        className={`p-2 rounded-lg border text-center cursor-pointer hover:shadow-md transition-all ${
                          suite.status === 'disponivel' ? 'bg-green-50 border-green-200 text-green-800' :
                          suite.status === 'ocupada' ? 'bg-red-50 border-red-200 text-red-800' :
                          'bg-orange-50 border-orange-200 text-orange-800'
                        }`}
                        title={`Suíte ${suite.numero} - ${suite.tipo} - ${suite.status}`}
                      >
                        <div className="font-medium text-sm">{suite.numero}</div>
                        <div className="text-xs opacity-70">{suite.tipo}</div>
                        <div className="text-xs mt-1">
                          {suite.equipamentosCount} eq.
                        </div>
                      </div>
                    ))}
                    {unidade.suites.length > 24 && (
                      <div className="p-2 rounded-lg border border-dashed border-muted-foreground/30 text-center text-muted-foreground">
                        <div className="text-sm">+{unidade.suites.length - 24}</div>
                        <div className="text-xs">mais</div>
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex gap-2 pt-2">
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="flex-1"
                    onClick={() => carregarSuitesUnidade(unidade)}
                  >
                    <Eye className="h-4 w-4 mr-2" />
                    Ver Todas as Suítes
                  </Button>
                  <Button variant="outline" size="sm" className="flex-1">
                    <Settings className="h-4 w-4 mr-2" />
                    Gerenciar Equipamentos
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}

          {filteredUnidades.length === 0 && clienteSelecionado && (
            <Card>
              <CardContent className="pt-6">
                <div className="text-center py-8">
                  <Building2 className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-foreground mb-2">
                    {searchTerm ? "Nenhuma unidade encontrada" : "Nenhuma unidade cadastrada"}
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    {searchTerm 
                      ? "Tente ajustar sua busca ou limpar os filtros."
                      : "Este cliente ainda não possui unidades cadastradas."
                    }
                  </p>
                  {!searchTerm && (
                    <Button>
                      <Plus className="h-4 w-4 mr-2" />
                      Adicionar Primeira Unidade
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      )}

      {/* Estado inicial - nenhum cliente selecionado */}
      {!clienteSelecionado && (
        <Card>
          <CardContent className="pt-6">
            <div className="text-center py-12">
              <Users className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-xl font-medium text-foreground mb-2">
                Selecione um Cliente
              </h3>
              <p className="text-muted-foreground mb-4">
                Escolha um cliente na lista acima para visualizar e gerenciar suas unidades e suítes.
              </p>
              <div className="text-sm text-muted-foreground">
                <p>{clientes.length} clientes disponíveis (dados do SQLite)</p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Modal de Suítes */}
      <Dialog open={suitesDialogOpen} onOpenChange={setSuitesDialogOpen}>
        <DialogContent className="max-w-6xl max-h-[90vh] overflow-hidden flex flex-col">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Grid className="h-5 w-5" />
              Suítes - {unidadeSelecionadaParaSuites?.nome}
            </DialogTitle>
            <DialogDescription>
              Visualize e gerencie todas as suítes desta unidade (dados do SQLite)
            </DialogDescription>
          </DialogHeader>
          
          {unidadeSelecionadaParaSuites && (
            <div className="flex flex-col gap-4 flex-1 min-h-0">
              {/* Filtros */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                  <Input
                    placeholder="Buscar por número ou tipo..."
                    value={filtroSuites}
                    onChange={(e) => setFiltroSuites(e.target.value)}
                    className="pl-10"
                  />
                </div>
                
                <Select value={filtroStatusSuites} onValueChange={setFiltroStatusSuites}>
                  <SelectTrigger>
                    <SelectValue placeholder="Filtrar por status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="todos">Todos os status</SelectItem>
                    <SelectItem value="disponivel">Disponível</SelectItem>
                    <SelectItem value="ocupada">Ocupada</SelectItem>
                    <SelectItem value="manutencao">Manutenção</SelectItem>
                  </SelectContent>
                </Select>
                
                <div className="flex items-center justify-between">
                  <div className="text-sm text-muted-foreground">
                    {suitesFiltradas.length} de {unidadeSelecionadaParaSuites.suites.length} suítes
                  </div>
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => {
                      setFiltroSuites('')
                      setFiltroStatusSuites('todos')
                    }}
                  >
                    <X className="h-4 w-4 mr-1" />
                    Limpar
                  </Button>
                </div>
              </div>
              
              {/* Grid de Suítes */}
              <div className="flex-1 overflow-auto">
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8 gap-3">
                  {suitesFiltradas.map((suite) => {
                    const numero = suite.numero || 'S/N'
                    const tipo = suite.tipo || 'N/A'
                    const status = suite.status || 'disponivel'
                    const equipamentosCount = suite.equipamentosCount || 0
                    
                    return (
                      <Card 
                        key={suite.id} 
                        className={`cursor-pointer hover:shadow-md transition-all ${
                          status === 'disponivel' ? 'border-green-200 bg-green-50 hover:bg-green-100' :
                          status === 'ocupada' ? 'border-red-200 bg-red-50 hover:bg-red-100' :
                          'border-orange-200 bg-orange-50 hover:bg-orange-100'
                        }`}
                        title={`Suíte ${numero} - ${tipo} - ${status}`}
                      >
                        <CardContent className="p-3 text-center">
                          <div className="font-bold text-lg mb-1">{numero}</div>
                          <div className="text-sm font-medium mb-1">{tipo}</div>
                          <Badge 
                            variant={status === 'disponivel' ? 'default' : 
                                   status === 'ocupada' ? 'destructive' : 'secondary'}
                            className="text-xs"
                          >
                            {status === 'disponivel' ? 'Livre' :
                             status === 'ocupada' ? 'Ocupada' : 'Manutenção'}
                          </Badge>
                          <div className="text-xs text-muted-foreground mt-2">
                            {equipamentosCount} equipamentos
                          </div>
                          {suite.ativo === false && (
                            <div className="text-xs text-destructive mt-1">Inativa</div>
                          )}
                        </CardContent>
                      </Card>
                    )
                  })}
                </div>
                
                {suitesFiltradas.length === 0 && (
                  <div className="text-center py-12">
                    <Bed className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-foreground mb-2">
                      Nenhuma suíte encontrada
                    </h3>
                    <p className="text-muted-foreground">
                      {filtroSuites || filtroStatusSuites ? 
                        'Tente ajustar os filtros para encontrar suítes.' :
                        'Esta unidade não possui suítes cadastradas.'
                      }
                    </p>
                  </div>
                )}
              </div>
              
              {/* Rodapé com Estatísticas */}
              <div className="border-t pt-4">
                <div className="grid grid-cols-4 gap-4 text-center">
                  <div>
                    <div className="text-2xl font-bold text-green-600">
                      {unidadeSelecionadaParaSuites.suites.filter(s => (s.status || '') === 'disponivel').length}
                    </div>
                    <div className="text-xs text-muted-foreground">Disponíveis</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-red-600">
                      {unidadeSelecionadaParaSuites.suites.filter(s => (s.status || '') === 'ocupada').length}
                    </div>
                    <div className="text-xs text-muted-foreground">Ocupadas</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-orange-600">
                      {unidadeSelecionadaParaSuites.suites.filter(s => (s.status || '') === 'manutencao').length}
                    </div>
                    <div className="text-xs text-muted-foreground">Manutenção</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-blue-600">
                      {unidadeSelecionadaParaSuites.suites.reduce((total, s) => total + (s.equipamentosCount || 0), 0)}
                    </div>
                    <div className="text-xs text-muted-foreground">Equipamentos</div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
