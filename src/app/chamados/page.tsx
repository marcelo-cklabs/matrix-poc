'use client'

import { useState, useMemo, useEffect, useCallback } from 'react'
import { useSearchParams, useRouter, usePathname } from 'next/navigation'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { useAuth, ProtectedRoute } from '@/components/auth/auth-system'
import { 
  Plus, 
  Search, 
  Filter, 
  Clock, 
  User, 
  Building2, 
  AlertTriangle,
  CheckCircle,
  Ticket,
  ArrowUpDown,
  Eye,
  Edit2,
  MoreVertical,
  Calendar,
  X,
  List,
  Columns,
  Flag,
  Phone,
  Mail
} from 'lucide-react'
import { Chamado, UsuarioEcxus, Cliente } from '@/types'
import { chamados, usuariosEcxus, clientes } from '@/data'
import Link from 'next/link'

export default function ChamadosPage() {
  return (
    <ProtectedRoute>
      <ChamadosContent />
    </ProtectedRoute>
  )
}

function ChamadosContent() {
  const { usuario, isGerente, isTecnico } = useAuth()
  const searchParams = useSearchParams()
  const router = useRouter()
  const pathname = usePathname()
  const [chamadosData, setChamadosData] = useState<Chamado[]>(chamados)
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFiltro, setStatusFiltro] = useState<string>('__todos__')
  const [prioridadeFiltro, setPrioridadeFiltro] = useState<string>('__todos__')
  const [categoriaFiltro, setCategoriaFiltro] = useState<string>('__todos__')
  const [responsavelFiltro, setResponsavelFiltro] = useState<string>('__todos__')
  const [ordenacao, setOrdenacao] = useState<'recente' | 'antigo' | 'prioridade'>('recente')
  const [viewMode, setViewMode] = useState<'list' | 'kanban'>('list')

  // Status disponíveis para o kanban (memoizado para evitar recriação)
  const statusKanban = useMemo(() => [
    { key: 'aberto', label: 'Aberto', color: 'border-red-300 bg-red-100 dark:border-red-700 dark:bg-red-950' },
    { key: 'atribuido', label: 'Atribuído', color: 'border-blue-300 bg-blue-100 dark:border-blue-700 dark:bg-blue-950' },
    { key: 'em_andamento', label: 'Em Andamento', color: 'border-yellow-300 bg-yellow-100 dark:border-yellow-700 dark:bg-yellow-950' },
    { key: 'aguardando_cliente', label: 'Aguardando Cliente', color: 'border-orange-300 bg-orange-100 dark:border-orange-700 dark:bg-orange-950' },
    { key: 'resolvido', label: 'Resolvido', color: 'border-green-300 bg-green-100 dark:border-green-700 dark:bg-green-950' },
    { key: 'fechado', label: 'Fechado', color: 'border-slate-300 bg-slate-100 dark:border-slate-600 dark:bg-slate-800' }
  ], [])

  // Componente Card do Chamado para Kanban
  const ChamadoKanbanCard = ({ chamado }: { chamado: Chamado }) => {
    const prioridadeConfig = getPrioridadeConfig(chamado.prioridade)
    
    return (
      <Card className="mb-3 cursor-pointer hover:shadow-md transition-shadow bg-card border-border">
        <CardContent className="p-4">
          <div className="space-y-3">
            {/* Header com prioridade e categoria */}
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-2">
                <Badge variant="outline" className="text-xs">
                  {chamado.categoria === 'hardware' ? 'HW' : 'SW'}
                </Badge>
                <span className={`text-xs font-medium ${prioridadeConfig.color}`}>
                  {prioridadeConfig.label}
                </span>
              </div>
              <div className="flex items-center gap-1">
                <Link href={`/chamados/${chamado.id}`}>
                  <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                    <Eye className="h-3 w-3" />
                  </Button>
                </Link>
                {(isGerente || chamado.atribuidoPara === usuario?.id) && (
                  <Link href={`/chamados/${chamado.id}/editar`}>
                    <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                      <Edit2 className="h-3 w-3" />
                    </Button>
                  </Link>
                )}
              </div>
            </div>

            {/* Título */}
            <h4 className="font-medium text-sm line-clamp-2 leading-tight text-foreground">
              {chamado.titulo}
            </h4>

            {/* Cliente */}
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <Building2 className="h-3 w-3" />
              <span className="truncate">{getNomeCliente(chamado.clienteId)}</span>
            </div>

            {/* Contato */}
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <User className="h-3 w-3" />
              <span className="truncate">{chamado.nomeContato}</span>
            </div>

            {/* Responsável */}
            {chamado.atribuidoPara && (
              <div className="flex items-center gap-1 text-xs">
                <User className="h-3 w-3 text-blue-500" />
                <span className="truncate text-blue-600 dark:text-blue-400 font-medium">
                  {getNomeUsuario(chamado.atribuidoPara)}
                </span>
              </div>
            )}

            {/* Data */}
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <Calendar className="h-3 w-3" />
              <span>{new Date(chamado.dataAbertura).toLocaleDateString('pt-BR')}</span>
            </div>

            {/* ID do chamado */}
            <div className="text-xs text-muted-foreground font-mono">
              #{chamado.id.replace('chamado-', '')}
            </div>
          </div>
        </CardContent>
      </Card>
    )
  }

  // Função para atualizar URL com filtros usando useCallback
  const updateUrlWithFilters = useCallback((filters: {
    status?: string
    prioridade?: string
    categoria?: string
    responsavel?: string
    buscar?: string
  }) => {
    const params = new URLSearchParams()
    
    if (filters.status && filters.status !== '__todos__') {
      params.set('status', filters.status)
    }
    if (filters.prioridade && filters.prioridade !== '__todos__') {
      params.set('prioridade', filters.prioridade)
    }
    if (filters.categoria && filters.categoria !== '__todos__') {
      params.set('categoria', filters.categoria)
    }
    if (filters.responsavel && filters.responsavel !== '__todos__') {
      params.set('responsavel', filters.responsavel)
    }
    if (filters.buscar) {
      params.set('buscar', filters.buscar)
    }
    
    const queryString = params.toString()
    const newUrl = queryString ? `${pathname}?${queryString}` : pathname
    router.push(newUrl, { scroll: false })
  }, [pathname, router])

  // Inicializar filtros com parâmetros da URL
  useEffect(() => {
    const statusFromUrl = searchParams.get('status')
    const prioridadeFromUrl = searchParams.get('prioridade')
    const categoriaFromUrl = searchParams.get('categoria')
    const responsavelFromUrl = searchParams.get('responsavel')
    const clienteFromUrl = searchParams.get('cliente')
    const buscarFromUrl = searchParams.get('buscar')

    if (statusFromUrl) {
      setStatusFiltro(statusFromUrl)
    }
    if (prioridadeFromUrl) {
      setPrioridadeFiltro(prioridadeFromUrl)
    }
    if (categoriaFromUrl) {
      setCategoriaFiltro(categoriaFromUrl)
    }
    if (responsavelFromUrl) {
      setResponsavelFiltro(responsavelFromUrl)
    }
    if (buscarFromUrl) {
      setSearchTerm(buscarFromUrl)
    }
    // Se vier filtro de cliente, adicionar à busca
    if (clienteFromUrl) {
      const cliente = clientes.find(c => c.id === clienteFromUrl)
      if (cliente) {
        setSearchTerm(cliente.nome)
      }
    }
  }, [searchParams, updateUrlWithFilters])

  // Filtrar chamados baseado nos critérios e permissões
  const chamadosFiltrados = useMemo(() => {
    let chamadosFiltradosBase = chamadosData.filter(chamado => {
      // Filtro de busca por texto
      const matchText = !searchTerm || 
        chamado.titulo.toLowerCase().includes(searchTerm.toLowerCase()) ||
        chamado.descricao.toLowerCase().includes(searchTerm.toLowerCase()) ||
        chamado.nomeContato.toLowerCase().includes(searchTerm.toLowerCase()) ||
        chamado.id.toLowerCase().includes(searchTerm.toLowerCase())

      // Filtro por status
      const matchStatus = statusFiltro === '__todos__' || chamado.status === statusFiltro

      // Filtro por prioridade
      const matchPrioridade = prioridadeFiltro === '__todos__' || chamado.prioridade === prioridadeFiltro

      // Filtro por categoria
      const matchCategoria = categoriaFiltro === '__todos__' || chamado.categoria === categoriaFiltro

      // Filtro por responsável
      const matchResponsavel = responsavelFiltro === '__todos__' || 
        (responsavelFiltro === '__sem_responsavel__' && !chamado.atribuidoPara) ||
        chamado.atribuidoPara === responsavelFiltro

      return matchText && matchStatus && matchPrioridade && matchCategoria && matchResponsavel
    })

    // Aplicar filtro de permissão para técnicos
    if (isTecnico && !isGerente) {
      chamadosFiltradosBase = chamadosFiltradosBase.filter(chamado => 
        !chamado.atribuidoPara || chamado.atribuidoPara === usuario?.id
      )
    }

    // Ordenação
    return chamadosFiltradosBase.sort((a, b) => {
      switch (ordenacao) {
        case 'recente':
          return new Date(b.dataAbertura).getTime() - new Date(a.dataAbertura).getTime()
        case 'antigo':
          return new Date(a.dataAbertura).getTime() - new Date(b.dataAbertura).getTime()
        case 'prioridade':
          const prioridadeOrdem = { critica: 4, alta: 3, media: 2, baixa: 1 }
          return prioridadeOrdem[b.prioridade] - prioridadeOrdem[a.prioridade]
        default:
          return 0
      }
    })
  }, [chamadosData, searchTerm, statusFiltro, prioridadeFiltro, categoriaFiltro, responsavelFiltro, ordenacao, isTecnico, isGerente, usuario?.id])

  // Agrupar chamados por status para o kanban
  const chamadosKanban = useMemo(() => {
    const grupos: Record<string, Chamado[]> = {}
    
    statusKanban.forEach(status => {
      grupos[status.key] = chamadosFiltrados.filter(c => c.status === status.key)
    })
    
    return grupos
  }, [chamadosFiltrados, statusKanban])

  // Função para obter nome do cliente
  const getNomeCliente = (clienteId: string): string => {
    const cliente = clientes.find(c => c.id === clienteId)
    return cliente?.nome || 'Cliente não encontrado'
  }

  // Função para obter nome do usuário
  const getNomeUsuario = (usuarioId?: string): string => {
    if (!usuarioId) return 'Não atribuído'
    const user = usuariosEcxus.find(u => u.id === usuarioId)
    return user?.nome || 'Usuário não encontrado'
  }

  // Função para formatar data
  const formatarData = (dataISO: string) => {
    return new Date(dataISO).toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  // Função para obter configuração de status
  const getStatusConfig = (status: string) => {
    const configs = {
      'aberto': { color: 'destructive', icon: AlertTriangle, label: 'Aberto' },
      'atribuido': { color: 'secondary', icon: User, label: 'Atribuído' },
      'em_andamento': { color: 'default', icon: Clock, label: 'Em Andamento' },
      'aguardando_cliente': { color: 'outline', icon: Clock, label: 'Aguardando Cliente' },
      'resolvido': { color: 'default', icon: CheckCircle, label: 'Resolvido' },
      'fechado': { color: 'secondary', icon: CheckCircle, label: 'Fechado' }
    }
    return configs[status as keyof typeof configs] || configs.aberto
  }

  // Função para obter configuração de prioridade
  const getPrioridadeConfig = (prioridade: string) => {
    const configs = {
      'critica': { color: 'text-red-600', label: 'Crítica' },
      'alta': { color: 'text-orange-600', label: 'Alta' },
      'media': { color: 'text-yellow-600', label: 'Média' },
      'baixa': { color: 'text-green-600', label: 'Baixa' }
    }
    return configs[prioridade as keyof typeof configs] || configs.media
  }

  // Estatísticas dos chamados
  const estatisticas = useMemo(() => {
    const total = chamadosFiltrados.length
    const abertos = chamadosFiltrados.filter(c => c.status === 'aberto').length
    const emAndamento = chamadosFiltrados.filter(c => c.status === 'em_andamento').length
    const criticos = chamadosFiltrados.filter(c => c.prioridade === 'critica').length
    const semResponsavel = chamadosFiltrados.filter(c => !c.atribuidoPara).length

    return { total, abertos, emAndamento, criticos, semResponsavel }
  }, [chamadosFiltrados])

  // Limpar filtros
  const limparFiltros = () => {
    setSearchTerm('')
    setStatusFiltro('__todos__')
    setPrioridadeFiltro('__todos__')
    setCategoriaFiltro('__todos__')
    setResponsavelFiltro('__todos__')
    // Limpar URL
    router.push(pathname, { scroll: false })
  }

  // Funções para atualizar filtros e URL
  const handleStatusChange = (value: string) => {
    setStatusFiltro(value)
    updateUrlWithFilters({
      status: value,
      prioridade: prioridadeFiltro,
      categoria: categoriaFiltro,
      responsavel: responsavelFiltro,
      buscar: searchTerm
    })
  }

  const handlePrioridadeChange = (value: string) => {
    setPrioridadeFiltro(value)
    updateUrlWithFilters({
      status: statusFiltro,
      prioridade: value,
      categoria: categoriaFiltro,
      responsavel: responsavelFiltro,
      buscar: searchTerm
    })
  }

  const handleCategoriaChange = (value: string) => {
    setCategoriaFiltro(value)
    updateUrlWithFilters({
      status: statusFiltro,
      prioridade: prioridadeFiltro,
      categoria: value,
      responsavel: responsavelFiltro,
      buscar: searchTerm
    })
  }

  const handleResponsavelChange = (value: string) => {
    setResponsavelFiltro(value)
    updateUrlWithFilters({
      status: statusFiltro,
      prioridade: prioridadeFiltro,
      categoria: categoriaFiltro,
      responsavel: value,
      buscar: searchTerm
    })
  }

  // Função para debounce da busca
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      if (searchTerm !== (searchParams.get('buscar') || '')) {
        updateUrlWithFilters({
          status: statusFiltro,
          prioridade: prioridadeFiltro,
          categoria: categoriaFiltro,
          responsavel: responsavelFiltro,
          buscar: searchTerm
        })
      }
    }, 500)
    
    return () => clearTimeout(timeoutId)
  }, [searchTerm, statusFiltro, prioridadeFiltro, categoriaFiltro, responsavelFiltro, searchParams, updateUrlWithFilters])

  // Função simplificada para busca
  const handleSearchChange = (value: string) => {
    setSearchTerm(value)
  }

  const temFiltrosAtivos = searchTerm || 
    statusFiltro !== '__todos__' || 
    prioridadeFiltro !== '__todos__' || 
    categoriaFiltro !== '__todos__' || 
    responsavelFiltro !== '__todos__'

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground flex items-center gap-2">
            <Ticket className="h-8 w-8" />
            Chamados
          </h1>
          <p className="text-muted-foreground mt-1">
            Gerencie todos os chamados de suporte ({chamadosFiltrados.length} exibidos)
          </p>
        </div>
        
        <div className="flex gap-2">
          {/* Toggle View Mode */}
          <div className="flex border rounded-lg p-1">
            <Button
              variant={viewMode === 'list' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setViewMode('list')}
              className="h-8"
            >
              <List className="h-4 w-4 mr-2" />
              Lista
            </Button>
            <Button
              variant={viewMode === 'kanban' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setViewMode('kanban')}
              className="h-8"
            >
              <Columns className="h-4 w-4 mr-2" />
              Kanban
            </Button>
          </div>
          
          <Button variant="outline" onClick={() => window.location.reload()}>
            <ArrowUpDown className="h-4 w-4 mr-2" />
            Atualizar
          </Button>
          <Link href="/chamados/novo">
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Novo Chamado
            </Button>
          </Link>
        </div>
      </div>

      {/* Estatísticas */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total</p>
                <p className="text-2xl font-bold">{estatisticas.total}</p>
              </div>
              <Ticket className="h-8 w-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Abertos</p>
                <p className="text-2xl font-bold text-red-600">{estatisticas.abertos}</p>
              </div>
              <AlertTriangle className="h-8 w-8 text-red-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Em Andamento</p>
                <p className="text-2xl font-bold text-blue-600">{estatisticas.emAndamento}</p>
              </div>
              <Clock className="h-8 w-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Críticos</p>
                <p className="text-2xl font-bold text-red-600">{estatisticas.criticos}</p>
              </div>
              <AlertTriangle className="h-8 w-8 text-red-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Sem Responsável</p>
                <p className="text-2xl font-bold text-orange-600">{estatisticas.semResponsavel}</p>
              </div>
              <User className="h-8 w-8 text-orange-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filtros */}
      <Card>
        <CardContent className="p-4">
          <div className="space-y-4">
            {/* Linha 1: Busca e Ordenação */}
            <div className="flex gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                <Input
                  placeholder="Buscar por título, descrição, contato ou ID..."
                  value={searchTerm}
                  onChange={(e) => handleSearchChange(e.target.value)}
                  className="pl-10"
                />
              </div>
              
              {viewMode === 'list' && (
                <Select value={ordenacao} onValueChange={(value: any) => setOrdenacao(value)}>
                  <SelectTrigger className="w-48">
                    <SelectValue placeholder="Ordenar por..." />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="recente">Mais Recentes</SelectItem>
                    <SelectItem value="antigo">Mais Antigos</SelectItem>
                    <SelectItem value="prioridade">Por Prioridade</SelectItem>
                  </SelectContent>
                </Select>
              )}
            </div>

            {/* Linha 2: Filtros específicos */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              
              {/* Filtro por Status */}
              <Select value={statusFiltro} onValueChange={handleStatusChange}>
                <SelectTrigger>
                  <SelectValue placeholder="Status..." />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="__todos__">Todos Status</SelectItem>
                  <SelectItem value="aberto">Aberto</SelectItem>
                  <SelectItem value="atribuido">Atribuído</SelectItem>
                  <SelectItem value="em_andamento">Em Andamento</SelectItem>
                  <SelectItem value="aguardando_cliente">Aguardando Cliente</SelectItem>
                  <SelectItem value="resolvido">Resolvido</SelectItem>
                  <SelectItem value="fechado">Fechado</SelectItem>
                </SelectContent>
              </Select>

              {/* Filtro por Prioridade */}
              <Select value={prioridadeFiltro} onValueChange={handlePrioridadeChange}>
                <SelectTrigger>
                  <SelectValue placeholder="Prioridade..." />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="__todos__">Todas Prioridades</SelectItem>
                  <SelectItem value="critica">Crítica</SelectItem>
                  <SelectItem value="alta">Alta</SelectItem>
                  <SelectItem value="media">Média</SelectItem>
                  <SelectItem value="baixa">Baixa</SelectItem>
                </SelectContent>
              </Select>

              {/* Filtro por Categoria */}
              <Select value={categoriaFiltro} onValueChange={handleCategoriaChange}>
                <SelectTrigger>
                  <SelectValue placeholder="Categoria..." />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="__todos__">Todas Categorias</SelectItem>
                  <SelectItem value="hardware">Hardware</SelectItem>
                  <SelectItem value="software">Software</SelectItem>
                </SelectContent>
              </Select>

              {/* Filtro por Responsável (apenas para gerentes) */}
              {isGerente && (
                <Select value={responsavelFiltro} onValueChange={handleResponsavelChange}>
                  <SelectTrigger>
                    <SelectValue placeholder="Responsável..." />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="__todos__">Todos Responsáveis</SelectItem>
                    <SelectItem value="__sem_responsavel__">Sem Responsável</SelectItem>
                    {usuariosEcxus
                      .filter(u => u.ativo)
                      .map(usuario => (
                        <SelectItem key={usuario.id} value={usuario.id}>
                          {usuario.nome}
                        </SelectItem>
                      ))
                    }
                  </SelectContent>
                </Select>
              )}
            </div>

            {/* Botão limpar filtros */}
            {temFiltrosAtivos && (
              <div className="flex justify-end">
                <Button variant="outline" onClick={limparFiltros}>
                  <X className="h-4 w-4 mr-2" />
                  Limpar Filtros
                </Button>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Conteúdo Principal - Lista ou Kanban */}
      {viewMode === 'list' ? (
        /* VIEW LISTA */
        <div className="space-y-4">
          {chamadosFiltrados.map((chamado) => {
            const statusConfig = getStatusConfig(chamado.status)
            const prioridadeConfig = getPrioridadeConfig(chamado.prioridade)
            const StatusIcon = statusConfig.icon
            
            return (
              <Card key={chamado.id} className="hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1 space-y-3">
                      {/* Header do chamado */}
                      <div className="flex items-start gap-3">
                        <StatusIcon className="h-5 w-5 mt-1 text-muted-foreground" />
                        <div className="flex-1">
                          <div className="flex items-start justify-between">
                            <div>
                              <h3 className="font-semibold text-lg">{chamado.titulo}</h3>
                              <p className="text-sm text-muted-foreground">ID: {chamado.id}</p>
                            </div>
                            <div className="flex items-center gap-2">
                              <Badge variant={statusConfig.color as any}>
                                {statusConfig.label}
                              </Badge>
                              <span className={`text-sm font-medium ${prioridadeConfig.color}`}>
                                {prioridadeConfig.label}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Descrição */}
                      <p className="text-sm text-muted-foreground line-clamp-2">
                        {chamado.descricao}
                      </p>

                      {/* Informações do chamado */}
                      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm">
                        <div className="flex items-center gap-2">
                          <Building2 className="h-4 w-4 text-muted-foreground" />
                          <span>{getNomeCliente(chamado.clienteId)}</span>
                        </div>
                        
                        <div className="flex items-center gap-2">
                          <User className="h-4 w-4 text-muted-foreground" />
                          <span>{chamado.nomeContato}</span>
                        </div>
                        
                        <div className="flex items-center gap-2">
                          <User className="h-4 w-4 text-muted-foreground" />
                          <span>Responsável: {getNomeUsuario(chamado.atribuidoPara)}</span>
                        </div>
                        
                        <div className="flex items-center gap-2">
                          <Calendar className="h-4 w-4 text-muted-foreground" />
                          <span>{formatarData(chamado.dataAbertura)}</span>
                        </div>
                      </div>

                      {/* Categoria e contato adicional */}
                      <div className="flex items-center gap-4 text-sm">
                        <Badge variant="outline">
                          {chamado.categoria === 'hardware' ? 'Hardware' : 'Software'}
                        </Badge>
                        {chamado.telefoneContato && (
                          <span className="text-muted-foreground">
                            Tel: {chamado.telefoneContato}
                          </span>
                        )}
                        {chamado.emailContato && (
                          <span className="text-muted-foreground">
                            Email: {chamado.emailContato}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Ações */}
                    <div className="flex items-center gap-2 ml-4">
                      <Link href={`/chamados/${chamado.id}`}>
                        <Button variant="outline" size="sm">
                          <Eye className="h-4 w-4 mr-2" />
                          Ver Detalhes
                        </Button>
                      </Link>
                      
                      {(isGerente || chamado.atribuidoPara === usuario?.id) && (
                        <Link href={`/chamados/${chamado.id}/editar`}>
                          <Button variant="ghost" size="sm">
                            <Edit2 className="h-4 w-4" />
                          </Button>
                        </Link>
                      )}
                      
                      <Button variant="ghost" size="sm">
                        <MoreVertical className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      ) : (
        /* VIEW KANBAN */
        <div className="flex gap-6 overflow-x-auto pb-4 min-h-[calc(100vh-24rem)]">
          {statusKanban.map((status) => {
            const chamadosColuna = chamadosKanban[status.key] || []
            
            return (
              <div key={status.key} className="flex-shrink-0 w-80">
                <Card className={`${status.color} border-2 h-full`}>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base font-semibold flex items-center justify-between text-foreground">
                      <span>{status.label}</span>
                      <Badge variant="outline" className="ml-2 bg-background/80">
                        {chamadosColuna.length}
                      </Badge>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="pt-0 h-[calc(100vh-28rem)] overflow-y-auto">
                    {chamadosColuna.map((chamado) => (
                      <ChamadoKanbanCard key={chamado.id} chamado={chamado} />
                    ))}
                    
                    {chamadosColuna.length === 0 && (
                      <div className="text-center py-8 text-muted-foreground">
                        <p className="text-sm">Nenhum chamado</p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>
            )
          })}
        </div>
      )}

      {/* Estado vazio */}
      {chamadosFiltrados.length === 0 && (
        <Card>
          <CardContent className="pt-6">
            <div className="text-center py-8">
              <Ticket className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-medium text-foreground mb-2">
                {temFiltrosAtivos ? "Nenhum chamado encontrado" : "Nenhum chamado registrado"}
              </h3>
              <p className="text-muted-foreground mb-4">
                {temFiltrosAtivos 
                  ? "Tente ajustar os filtros de busca ou limpar todos os filtros."
                  : "Quando houver chamados de suporte, eles aparecerão aqui."
                }
              </p>
              
              <div className="flex gap-2 justify-center">
                {temFiltrosAtivos ? (
                  <Button onClick={limparFiltros} variant="outline">
                    <X className="h-4 w-4 mr-2" />
                    Limpar Filtros
                  </Button>
                ) : (
                  <Link href="/chamados/novo">
                    <Button>
                      <Plus className="h-4 w-4 mr-2" />
                      Abrir Chamado
                    </Button>
                  </Link>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Resumo dos filtros ativos */}
      {temFiltrosAtivos && chamadosFiltrados.length > 0 && (
        <Card className="bg-muted/50">
          <CardContent className="p-4">
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-2">
                <Filter className="h-4 w-4" />
                <span>
                  Exibindo {chamadosFiltrados.length} chamados
                </span>
                <span className="text-muted-foreground">
                  {searchTerm && `• Busca: "${searchTerm}"`}
                  {statusFiltro !== '__todos__' && `• Status: ${getStatusConfig(statusFiltro).label}`}
                  {prioridadeFiltro !== '__todos__' && `• Prioridade: ${getPrioridadeConfig(prioridadeFiltro).label}`}
                  {categoriaFiltro !== '__todos__' && `• Categoria: ${categoriaFiltro === 'hardware' ? 'Hardware' : 'Software'}`}
                  {responsavelFiltro !== '__todos__' && responsavelFiltro !== '__sem_responsavel__' && `• Responsável: ${getNomeUsuario(responsavelFiltro)}`}
                  {responsavelFiltro === '__sem_responsavel__' && `• Sem Responsável`}
                </span>
              </div>
              <Button variant="ghost" size="sm" onClick={limparFiltros}>
                <X className="h-4 w-4 mr-1" />
                Limpar
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
