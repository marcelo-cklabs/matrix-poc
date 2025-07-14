'use client'

import { useState, useMemo } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { useAuth, ProtectedRoute } from '@/components/auth/auth-system'
import { 
  ArrowLeft, 
  Clock, 
  User, 
  Building2, 
  AlertTriangle,
  CheckCircle,
  FileText,
  Monitor,
  Phone,
  Mail,
  Edit2,
  Save,
  History,
  MapPin,
  Calendar,
  Tag,
  Flag,
  MessageSquare,
  Loader2
} from 'lucide-react'
import { 
  Chamado, 
  HistoricoChamado, 
  UsuarioEcxus, 
  Cliente, 
  UnidadeCliente, 
  Suite, 
  Equipamento 
} from '@/types'
import { 
  chamados, 
  usuariosEcxus, 
  clientes, 
  unidadesCliente, 
  suites, 
  equipamentos 
} from '@/data'
import Link from 'next/link'

export default function ChamadoDetalhesPage() {
  return (
    <ProtectedRoute>
      <ChamadoDetalhesContent />
    </ProtectedRoute>
  )
}

function ChamadoDetalhesContent() {
  const params = useParams()
  const router = useRouter()
  const { usuario, isGerente, isTecnico } = useAuth()
  const chamadoId = params.id as string

  // Estados para edição
  const [editandoStatus, setEditandoStatus] = useState(false)
  const [editandoAtribuicao, setEditandoAtribuicao] = useState(false)
  const [editandoPrioridade, setEditandoPrioridade] = useState(false)
  const [adicionandoComentario, setAdicionandoComentario] = useState(false)
  
  // Estados dos valores
  const [novoStatus, setNovoStatus] = useState('')
  const [novaAtribuicao, setNovaAtribuicao] = useState('')
  const [novaPrioridade, setNovaPrioridade] = useState('')
  const [comentario, setComentario] = useState('')
  const [loading, setLoading] = useState(false)

  // Buscar chamado
  const chamado = useMemo(() => {
    return chamados.find(c => c.id === chamadoId)
  }, [chamadoId])

  // Verificar permissões
  const podeEditar = useMemo(() => {
    if (!chamado || !usuario) return false
    
    // Gerente pode editar qualquer chamado
    if (isGerente) return true
    
    // Técnico só pode editar chamados atribuídos a ele ou sem atribuição
    if (isTecnico) {
      return !chamado.atribuidoPara || chamado.atribuidoPara === usuario.id
    }
    
    return false
  }, [chamado, usuario, isGerente, isTecnico])

  // Dados relacionados
  const cliente = useMemo(() => {
    if (!chamado) return null
    return clientes.find(c => c.id === chamado.clienteId)
  }, [chamado])

  const unidadeCliente = useMemo(() => {
    if (!chamado) return null
    return unidadesCliente.find(u => u.id === chamado.unidadeClienteId)
  }, [chamado])

  const suite = useMemo(() => {
    if (!chamado || !chamado.suiteId) return null
    return suites.find(s => s.id === chamado.suiteId)
  }, [chamado])

  const equipamento = useMemo(() => {
    if (!chamado || !chamado.equipamentoId) return null
    return equipamentos.find(e => e.id === chamado.equipamentoId)
  }, [chamado])

  const responsavel = useMemo(() => {
    if (!chamado || !chamado.atribuidoPara) return null
    return usuariosEcxus.find(u => u.id === chamado.atribuidoPara)
  }, [chamado])

  const abertoPorUsuario = useMemo(() => {
    if (!chamado) return null
    return usuariosEcxus.find(u => u.id === chamado.abertoPor)
  }, [chamado])

  if (!chamado) {
    return (
      <div className="p-6">
        <Alert variant="destructive">
          <AlertTriangle className="h-4 w-4" />
          <AlertDescription>
            Chamado não encontrado ou você não tem permissão para visualizá-lo.
          </AlertDescription>
        </Alert>
        <div className="mt-4">
          <Link href="/chamados">
            <Button variant="outline">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Voltar para Chamados
            </Button>
          </Link>
        </div>
      </div>
    )
  }

  // Configurações de status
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

  // Configurações de prioridade
  const getPrioridadeConfig = (prioridade: string) => {
    const configs = {
      'critica': { color: 'text-red-600', icon: Flag, label: 'Crítica' },
      'alta': { color: 'text-orange-600', icon: Flag, label: 'Alta' },
      'media': { color: 'text-yellow-600', icon: Flag, label: 'Média' },
      'baixa': { color: 'text-green-600', icon: Flag, label: 'Baixa' }
    }
    return configs[prioridade as keyof typeof configs] || configs.media
  }

  // Formatação de data
  const formatarData = (dataISO: string) => {
    return new Date(dataISO).toLocaleString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  // Calcular tempo decorrido
  const calcularTempoDecorrido = () => {
    const agora = new Date()
    const abertura = new Date(chamado.dataAbertura)
    const diffMs = agora.getTime() - abertura.getTime()
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60))
    const diffDays = Math.floor(diffHours / 24)
    
    if (diffDays > 0) {
      return `${diffDays} dias e ${diffHours % 24} horas`
    }
    return `${diffHours} horas`
  }

  // Função para salvar mudanças
  const salvarMudanca = async (tipo: 'status' | 'atribuicao' | 'prioridade' | 'comentario') => {
    setLoading(true)
    
    try {
      // Simular delay de API
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // Aqui seria a chamada real para a API
      console.log(`Salvando ${tipo}:`, {
        chamadoId,
        novoStatus,
        novaAtribuicao,
        novaPrioridade,
        comentario,
        usuarioId: usuario?.id
      })
      
      // Reset dos estados de edição
      if (tipo === 'status') setEditandoStatus(false)
      if (tipo === 'atribuicao') setEditandoAtribuicao(false)
      if (tipo === 'prioridade') setEditandoPrioridade(false)
      if (tipo === 'comentario') {
        setAdicionandoComentario(false)
        setComentario('')
      }
      
      // Aqui normalmente recarregaria os dados ou atualizaria o estado
      
    } catch (error) {
      console.error('Erro ao salvar:', error)
    } finally {
      setLoading(false)
    }
  }

  const statusConfig = getStatusConfig(chamado.status)
  const prioridadeConfig = getPrioridadeConfig(chamado.prioridade)
  const StatusIcon = statusConfig.icon
  const PrioridadeIcon = prioridadeConfig.icon

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href="/chamados">
            <Button variant="ghost" size="sm">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Voltar
            </Button>
          </Link>
          <div>
            <h1 className="text-3xl font-bold text-foreground">
              Chamado #{chamado.id}
            </h1>
            <p className="text-muted-foreground">
              Aberto há {calcularTempoDecorrido()}
            </p>
          </div>
        </div>
        
        <div className="flex gap-2">
          {podeEditar && (
            <Link href={`/chamados/${chamado.id}/editar`}>
              <Button variant="outline">
                <Edit2 className="h-4 w-4 mr-2" />
                Editar
              </Button>
            </Link>
          )}
          <Button onClick={() => window.location.reload()}>
            Atualizar
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Coluna Principal */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Informações do Problema */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5" />
                Informações do Problema
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              
              {/* Título */}
              <div>
                <Label className="text-sm text-muted-foreground">Título</Label>
                <h3 className="text-lg font-semibold">{chamado.titulo}</h3>
              </div>

              {/* Descrição */}
              <div>
                <Label className="text-sm text-muted-foreground">Descrição</Label>
                <p className="text-sm bg-muted/50 p-3 rounded-md whitespace-pre-wrap">
                  {chamado.descricao}
                </p>
              </div>

              {/* Categoria */}
              <div>
                <Label className="text-sm text-muted-foreground">Categoria</Label>
                <Badge variant="outline" className="mt-1">
                  {chamado.categoria === 'hardware' ? 'Hardware' : 'Software'}
                </Badge>
              </div>
            </CardContent>
          </Card>

          {/* Informações de Localização */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MapPin className="h-5 w-5" />
                Localização
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Cliente */}
                <div>
                  <Label className="text-sm text-muted-foreground">Cliente</Label>
                  <div className="flex items-center gap-2 mt-1">
                    <Building2 className="h-4 w-4" />
                    <span className="font-medium">{cliente?.nome}</span>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    CNPJ: {cliente?.cnpj}
                  </p>
                </div>

                {/* Unidade */}
                <div>
                  <Label className="text-sm text-muted-foreground">Unidade</Label>
                  <div className="flex items-center gap-2 mt-1">
                    <Building2 className="h-4 w-4" />
                    <span className="font-medium">{unidadeCliente?.nome}</span>
                  </div>
                  {unidadeCliente?.telefone && (
                    <p className="text-xs text-muted-foreground">
                      Tel: {unidadeCliente.telefone}
                    </p>
                  )}
                </div>

                {/* Suíte (se houver) */}
                {suite && (
                  <div>
                    <Label className="text-sm text-muted-foreground">Suíte</Label>
                    <div className="flex items-center gap-2 mt-1">
                      <MapPin className="h-4 w-4" />
                      <span className="font-medium">Suíte {suite.numero}</span>
                    </div>
                  </div>
                )}

                {/* Equipamento (se houver) */}
                {equipamento && (
                  <div>
                    <Label className="text-sm text-muted-foreground">Equipamento</Label>
                    <div className="flex items-center gap-2 mt-1">
                      <Monitor className="h-4 w-4" />
                      <span className="font-medium">{equipamento.codigo}</span>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      MAC: {equipamento.macAddress}
                    </p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Informações de Contato */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="h-5 w-5" />
                Contato
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              
              <div>
                <Label className="text-sm text-muted-foreground">Nome do Contato</Label>
                <p className="font-medium">{chamado.nomeContato}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {chamado.telefoneContato && (
                  <div>
                    <Label className="text-sm text-muted-foreground">Telefone</Label>
                    <div className="flex items-center gap-2">
                      <Phone className="h-4 w-4" />
                      <span>{chamado.telefoneContato}</span>
                    </div>
                  </div>
                )}

                {chamado.emailContato && (
                  <div>
                    <Label className="text-sm text-muted-foreground">Email</Label>
                    <div className="flex items-center gap-2">
                      <Mail className="h-4 w-4" />
                      <span>{chamado.emailContato}</span>
                    </div>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Adicionar Comentário */}
          {podeEditar && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MessageSquare className="h-5 w-5" />
                  Adicionar Comentário
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {adicionandoComentario ? (
                  <div className="space-y-3">
                    <Textarea
                      placeholder="Digite seu comentário ou observação..."
                      value={comentario}
                      onChange={(e) => setComentario(e.target.value)}
                      rows={3}
                    />
                    <div className="flex gap-2">
                      <Button 
                        onClick={() => salvarMudanca('comentario')}
                        disabled={!comentario.trim() || loading}
                      >
                        {loading ? (
                          <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                        ) : (
                          <Save className="h-4 w-4 mr-2" />
                        )}
                        Salvar Comentário
                      </Button>
                      <Button 
                        variant="ghost" 
                        onClick={() => {
                          setAdicionandoComentario(false)
                          setComentario('')
                        }}
                      >
                        Cancelar
                      </Button>
                    </div>
                  </div>
                ) : (
                  <Button 
                    variant="outline" 
                    onClick={() => setAdicionandoComentario(true)}
                  >
                    <MessageSquare className="h-4 w-4 mr-2" />
                    Adicionar Comentário
                  </Button>
                )}
              </CardContent>
            </Card>
          )}
        </div>

        {/* Coluna Lateral */}
        <div className="space-y-6">
          
          {/* Status e Controles */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Status e Controles</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              
              {/* Status Atual */}
              <div className="space-y-2">
                <Label className="text-sm text-muted-foreground">Status Atual</Label>
                <div className="flex items-center justify-between">
                  <Badge variant={statusConfig.color as any} className="flex items-center gap-1">
                    <StatusIcon className="h-3 w-3" />
                    {statusConfig.label}
                  </Badge>
                  {podeEditar && !editandoStatus && (
                    <Button 
                      variant="ghost" 
                      size="sm"
                      onClick={() => {
                        setEditandoStatus(true)
                        setNovoStatus(chamado.status)
                      }}
                    >
                      <Edit2 className="h-3 w-3" />
                    </Button>
                  )}
                </div>
                
                {editandoStatus && (
                  <div className="space-y-2">
                    <Select value={novoStatus} onValueChange={setNovoStatus}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="aberto">Aberto</SelectItem>
                        <SelectItem value="atribuido">Atribuído</SelectItem>
                        <SelectItem value="em_andamento">Em Andamento</SelectItem>
                        <SelectItem value="aguardando_cliente">Aguardando Cliente</SelectItem>
                        <SelectItem value="resolvido">Resolvido</SelectItem>
                        {isGerente && <SelectItem value="fechado">Fechado</SelectItem>}
                      </SelectContent>
                    </Select>
                    <div className="flex gap-1">
                      <Button 
                        size="sm" 
                        onClick={() => salvarMudanca('status')}
                        disabled={loading}
                      >
                        {loading ? <Loader2 className="h-3 w-3 animate-spin" /> : <Save className="h-3 w-3" />}
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        onClick={() => setEditandoStatus(false)}
                      >
                        Cancelar
                      </Button>
                    </div>
                  </div>
                )}
              </div>

              {/* Prioridade */}
              <div className="space-y-2">
                <Label className="text-sm text-muted-foreground">Prioridade</Label>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <PrioridadeIcon className={`h-4 w-4 ${prioridadeConfig.color}`} />
                    <span className={`font-medium ${prioridadeConfig.color}`}>
                      {prioridadeConfig.label}
                    </span>
                  </div>
                  {podeEditar && !editandoPrioridade && (
                    <Button 
                      variant="ghost" 
                      size="sm"
                      onClick={() => {
                        setEditandoPrioridade(true)
                        setNovaPrioridade(chamado.prioridade)
                      }}
                    >
                      <Edit2 className="h-3 w-3" />
                    </Button>
                  )}
                </div>
                
                {editandoPrioridade && (
                  <div className="space-y-2">
                    <Select value={novaPrioridade} onValueChange={setNovaPrioridade}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="critica">Crítica</SelectItem>
                        <SelectItem value="alta">Alta</SelectItem>
                        <SelectItem value="media">Média</SelectItem>
                        <SelectItem value="baixa">Baixa</SelectItem>
                      </SelectContent>
                    </Select>
                    <div className="flex gap-1">
                      <Button 
                        size="sm" 
                        onClick={() => salvarMudanca('prioridade')}
                        disabled={loading}
                      >
                        {loading ? <Loader2 className="h-3 w-3 animate-spin" /> : <Save className="h-3 w-3" />}
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        onClick={() => setEditandoPrioridade(false)}
                      >
                        Cancelar
                      </Button>
                    </div>
                  </div>
                )}
              </div>

              {/* Responsável */}
              <div className="space-y-2">
                <Label className="text-sm text-muted-foreground">Responsável</Label>
                <div className="flex items-center justify-between">
                  <div>
                    {responsavel ? (
                      <div className="flex items-center gap-2">
                        <User className="h-4 w-4" />
                        <span className="font-medium">{responsavel.nome}</span>
                      </div>
                    ) : (
                      <span className="text-muted-foreground">Não atribuído</span>
                    )}
                  </div>
                  {isGerente && !editandoAtribuicao && (
                    <Button 
                      variant="ghost" 
                      size="sm"
                      onClick={() => {
                        setEditandoAtribuicao(true)
                        setNovaAtribuicao(chamado.atribuidoPara || '')
                      }}
                    >
                      <Edit2 className="h-3 w-3" />
                    </Button>
                  )}
                </div>
                
                {editandoAtribuicao && (
                  <div className="space-y-2">
                    <Select value={novaAtribuicao} onValueChange={setNovaAtribuicao}>
                      <SelectTrigger>
                        <SelectValue placeholder="Selecionar responsável..." />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="">Sem atribuição</SelectItem>
                        {usuariosEcxus
                          .filter(u => u.ativo)
                          .map(user => (
                            <SelectItem key={user.id} value={user.id}>
                              {user.nome} - {user.perfil === 'gerente_suporte' ? 'Gerente' : 'Técnico'}
                            </SelectItem>
                          ))
                        }
                      </SelectContent>
                    </Select>
                    <div className="flex gap-1">
                      <Button 
                        size="sm" 
                        onClick={() => salvarMudanca('atribuicao')}
                        disabled={loading}
                      >
                        {loading ? <Loader2 className="h-3 w-3 animate-spin" /> : <Save className="h-3 w-3" />}
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        onClick={() => setEditandoAtribuicao(false)}
                      >
                        Cancelar
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Informações Temporais */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="h-5 w-5" />
                Timeline
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              
              <div className="space-y-3 text-sm">
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  <div>
                    <span className="font-medium">Aberto em:</span>
                    <p className="text-muted-foreground">{formatarData(chamado.dataAbertura)}</p>
                  </div>
                </div>

                {chamado.dataAtribuicao && (
                  <div className="flex items-center gap-2">
                    <User className="h-4 w-4 text-muted-foreground" />
                    <div>
                      <span className="font-medium">Atribuído em:</span>
                      <p className="text-muted-foreground">{formatarData(chamado.dataAtribuicao)}</p>
                    </div>
                  </div>
                )}

                {chamado.dataInicio && (
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-muted-foreground" />
                    <div>
                      <span className="font-medium">Iniciado em:</span>
                      <p className="text-muted-foreground">{formatarData(chamado.dataInicio)}</p>
                    </div>
                  </div>
                )}

                {chamado.dataResolucao && (
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-muted-foreground" />
                    <div>
                      <span className="font-medium">Resolvido em:</span>
                      <p className="text-muted-foreground">{formatarData(chamado.dataResolucao)}</p>
                    </div>
                  </div>
                )}

                {chamado.dataFechamento && (
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <div>
                      <span className="font-medium">Fechado em:</span>
                      <p className="text-muted-foreground">{formatarData(chamado.dataFechamento)}</p>
                      {chamado.tempoResolucao && (
                        <p className="text-xs text-muted-foreground">
                          Tempo total: {Math.floor(chamado.tempoResolucao / 60)}h {chamado.tempoResolucao % 60}min
                        </p>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Informações do Sistema */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <History className="h-5 w-5" />
                Informações do Sistema
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              
              <div>
                <Label className="text-xs text-muted-foreground">Aberto por:</Label>
                <p>{abertoPorUsuario?.nome || 'Usuário não encontrado'}</p>
              </div>

              <div>
                <Label className="text-xs text-muted-foreground">Criado em:</Label>
                <p>{formatarData(chamado.createdAt)}</p>
              </div>

              <div>
                <Label className="text-xs text-muted-foreground">Última atualização:</Label>
                <p>{formatarData(chamado.updatedAt)}</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
