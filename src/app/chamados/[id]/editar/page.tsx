'use client'

import { useState, useMemo, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { useAuth, ProtectedRoute } from '@/components/auth/auth-system'
import { HierarquiaSelector, useHierarquiaSelector } from '@/components/ui/hierarquia-selector'
import { 
  ArrowLeft, 
  Save, 
  AlertTriangle,
  User,
  Building2,
  FileText,
  Loader2
} from 'lucide-react'
import { Chamado } from '@/types'
import { 
  chamados, 
  gruposEmpresariais, 
  clientes, 
  locais, // ✅ ATUALIZADO: era suites, agora é locais
  equipamentos 
} from '@/data'
import Link from 'next/link'

export default function EditarChamadoPage() {
  return (
    <ProtectedRoute>
      <EditarChamadoContent />
    </ProtectedRoute>
  )
}

function EditarChamadoContent() {
  const params = useParams()
  const router = useRouter()
  const { usuario, isGerente, isTecnico } = useAuth()
  const chamadoId = params.id as string

  // Seletor hierárquico 
  const {
    grupoSelecionado,
    clienteSelecionado,
    localSelecionado, // ✅ ATUALIZADO: era suiteSelecionada
    setGrupoSelecionado,
    setClienteSelecionado,
    setLocalSelecionado, // ✅ ATUALIZADO: era setSuiteSelecionada
    hierarquiaValida
  } = useHierarquiaSelector()

  // Estados do formulário
  const [titulo, setTitulo] = useState('')
  const [descricao, setDescricao] = useState('')
  const [categoria, setCategoria] = useState<'hardware' | 'software' | ''>('')
  const [prioridade, setPrioridade] = useState<'baixa' | 'media' | 'alta' | 'critica' | ''>('')
  const [nomeContato, setNomeContato] = useState('')
  const [telefoneContato, setTelefoneContato] = useState('')
  const [emailContato, setEmailContato] = useState('')
  const [equipamentoId, setEquipamentoId] = useState('')
  
  // Estados de controle
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [chamadoCarregado, setChamadoCarregado] = useState(false)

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

  // Carregar dados do chamado - CORRIGIDO
  useEffect(() => {
    if (chamado && !chamadoCarregado) {
      // Preencher formulário com dados do chamado
      setTitulo(chamado.titulo)
      setDescricao(chamado.descricao)
      setCategoria(chamado.categoria)
      setPrioridade(chamado.prioridade)
      setNomeContato(chamado.nomeContato)
      setTelefoneContato(chamado.telefoneContato || '')
      setEmailContato(chamado.emailContato || '')
      setEquipamentoId(chamado.equipamentoId || '')
      
      // Configurar hierarquia
      const cliente = clientes.find(c => c.id === chamado.clienteId)
      if (cliente) {
        setGrupoSelecionado(cliente.grupoEmpresarialId)
        setClienteSelecionado(chamado.clienteId)
        setLocalSelecionado(chamado.localId) // ✅ ATUALIZADO: era chamado.suiteId
      }
      
      setChamadoCarregado(true)
    }
  }, [chamado, chamadoCarregado, setGrupoSelecionado, setClienteSelecionado, setLocalSelecionado])

  // Obter equipamentos do cliente selecionado - CORRIGIDO
  const equipamentosDisponiveis = clienteSelecionado 
    ? equipamentos.filter(eq => eq.clienteId === clienteSelecionado)
    : []

  // Obter equipamentos do local selecionado
  const equipamentosLocal = localSelecionado 
    ? equipamentosDisponiveis.filter(eq => eq.localId === localSelecionado)
    : []

  if (!chamado) {
    return (
      <div className="p-6">
        <Alert variant="destructive">
          <AlertTriangle className="h-4 w-4" />
          <AlertDescription>
            Chamado não encontrado.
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

  if (!podeEditar) {
    return (
      <div className="p-6">
        <Alert variant="destructive">
          <AlertTriangle className="h-4 w-4" />
          <AlertDescription>
            Você não tem permissão para editar este chamado.
          </AlertDescription>
        </Alert>
        <div className="mt-4 flex gap-2">
          <Link href={`/chamados/${chamado.id}`}>
            <Button variant="outline">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Ver Chamado
            </Button>
          </Link>
          <Link href="/chamados">
            <Button variant="outline">
              Voltar para Lista
            </Button>
          </Link>
        </div>
      </div>
    )
  }

  // Validar formulário
  const validarFormulario = (): boolean => {
    const novosErrors: Record<string, string> = {}

    if (!hierarquiaValida) {
      novosErrors.cliente = 'Cliente é obrigatório'
    }

    if (!titulo.trim()) {
      novosErrors.titulo = 'Título é obrigatório'
    }

    if (!descricao.trim()) {
      novosErrors.descricao = 'Descrição é obrigatória'
    }

    if (!categoria) {
      novosErrors.categoria = 'Categoria é obrigatória'
    }

    if (!prioridade) {
      novosErrors.prioridade = 'Prioridade é obrigatória'
    }

    if (!nomeContato.trim()) {
      novosErrors.nomeContato = 'Nome do contato é obrigatório'
    }

    // Validar email se fornecido
    if (emailContato && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailContato)) {
      novosErrors.emailContato = 'Email inválido'
    }

    setErrors(novosErrors)
    return Object.keys(novosErrors).length === 0
  }

  // Função para salvar as alterações - CORRIGIDO
  const handleSalvar = async () => {
    if (!validarFormulario()) {
      return
    }

    setLoading(true)

    try {
      // Simular envio para API
      await new Promise(resolve => setTimeout(resolve, 1500))

      // Dados atualizados do chamado
      const chamadoAtualizado = {
        ...chamado,
        clienteId: clienteSelecionado,
        localId: localSelecionado || undefined, // ✅ ATUALIZADO: era suiteId
        equipamentoId: equipamentoId || undefined,
        titulo: titulo.trim(),
        descricao: descricao.trim(),
        categoria,
        prioridade,
        nomeContato: nomeContato.trim(),
        telefoneContato: telefoneContato.trim() || undefined,
        emailContato: emailContato.trim() || undefined,
        updatedAt: new Date().toISOString(),
        updatedBy: usuario?.id || ''
      }

      console.log('Chamado atualizado:', chamadoAtualizado)

      // Redirecionar para o chamado
      router.push(`/chamados/${chamado.id}`)
    } catch (error) {
      console.error('Erro ao atualizar chamado:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link href={`/chamados/${chamado.id}`}>
          <Button variant="ghost" size="sm">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Voltar
          </Button>
        </Link>
        <div>
          <h1 className="text-3xl font-bold text-foreground">
            Editar Chamado #{chamado.id}
          </h1>
          <p className="text-muted-foreground">
            Altere as informações do chamado
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Formulário Principal */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Seleção Hierárquica */}
          <HierarquiaSelector
            gruposEmpresariais={gruposEmpresariais}
            clientes={clientes}
            locais={locais} // ✅ ATUALIZADO: era suites
            grupoSelecionado={grupoSelecionado}
            clienteSelecionado={clienteSelecionado}
            localSelecionado={localSelecionado} // ✅ ATUALIZADO: era suiteSelecionada
            onGrupoChange={setGrupoSelecionado}
            onClienteChange={setClienteSelecionado}
            onLocalChange={setLocalSelecionado} // ✅ ATUALIZADO: era onSuiteChange/setSuiteSelecionada
            incluirLocal={true} // ✅ ATUALIZADO: era incluirSuite
            mostrarTitulo={true}
            compacto={false}
          />
          {errors.cliente && (
            <p className="text-sm text-red-500">{errors.cliente}</p>
          )}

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
              <div className="space-y-2">
                <Label htmlFor="titulo">
                  Título do Problema <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="titulo"
                  placeholder="Ex: Ar-condicionado não liga na suíte 105"
                  value={titulo}
                  onChange={(e) => setTitulo(e.target.value)}
                  className={errors.titulo ? 'border-red-500' : ''}
                />
                {errors.titulo && (
                  <p className="text-sm text-red-500">{errors.titulo}</p>
                )}
              </div>

              {/* Descrição */}
              <div className="space-y-2">
                <Label htmlFor="descricao">
                  Descrição Detalhada <span className="text-red-500">*</span>
                </Label>
                <Textarea
                  id="descricao"
                  placeholder="Descreva o problema em detalhes..."
                  value={descricao}
                  onChange={(e) => setDescricao(e.target.value)}
                  rows={4}
                  className={errors.descricao ? 'border-red-500' : ''}
                />
                {errors.descricao && (
                  <p className="text-sm text-red-500">{errors.descricao}</p>
                )}
              </div>

              {/* Categoria e Prioridade */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="categoria">
                    Categoria <span className="text-red-500">*</span>
                  </Label>
                  <Select value={categoria} onValueChange={(value: any) => setCategoria(value)}>
                    <SelectTrigger className={errors.categoria ? 'border-red-500' : ''}>
                      <SelectValue placeholder="Selecione a categoria..." />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="hardware">Hardware - Problema físico/equipamento</SelectItem>
                      <SelectItem value="software">Software - Configuração/atualização</SelectItem>
                    </SelectContent>
                  </Select>
                  {errors.categoria && (
                    <p className="text-sm text-red-500">{errors.categoria}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="prioridade">
                    Prioridade <span className="text-red-500">*</span>
                  </Label>
                  <Select value={prioridade} onValueChange={(value: any) => setPrioridade(value)}>
                    <SelectTrigger className={errors.prioridade ? 'border-red-500' : ''}>
                      <SelectValue placeholder="Selecione a prioridade..." />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="critica">Crítica - Sistema completamente offline</SelectItem>
                      <SelectItem value="alta">Alta - Impacto significativo no funcionamento</SelectItem>
                      <SelectItem value="media">Média - Problema funcional</SelectItem>
                      <SelectItem value="baixa">Baixa - Melhoria ou treinamento</SelectItem>
                    </SelectContent>
                  </Select>
                  {errors.prioridade && (
                    <p className="text-sm text-red-500">{errors.prioridade}</p>
                  )}
                </div>
              </div>

              {/* Equipamento (opcional) */}
              {equipamentosDisponiveis.length > 0 && (
                <div className="space-y-2">
                  <Label htmlFor="equipamento">
                    Equipamento Relacionado (Opcional)
                  </Label>
                  <Select value={equipamentoId || "none"} onValueChange={(value) => setEquipamentoId(value === "none" ? "" : value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Selecione um equipamento específico..." />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="none">Nenhum equipamento específico</SelectItem>
                      {(localSelecionado ? equipamentosLocal : equipamentosDisponiveis).map(equipamento => (
                        <SelectItem key={equipamento.id} value={equipamento.id}>
                          {equipamento.codigo} - {equipamento.tipoEquipamentoId}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Informações de Contato */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="h-5 w-5" />
                Informações de Contato
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              
              {/* Nome do Contato */}
              <div className="space-y-2">
                <Label htmlFor="nomeContato">
                  Nome do Contato <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="nomeContato"
                  placeholder="Nome da pessoa que reportou o problema"
                  value={nomeContato}
                  onChange={(e) => setNomeContato(e.target.value)}
                  className={errors.nomeContato ? 'border-red-500' : ''}
                />
                {errors.nomeContato && (
                  <p className="text-sm text-red-500">{errors.nomeContato}</p>
                )}
              </div>

              {/* Telefone e Email */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="telefoneContato">Telefone (Opcional)</Label>
                  <Input
                    id="telefoneContato"
                    placeholder="(00) 00000-0000"
                    value={telefoneContato}
                    onChange={(e) => setTelefoneContato(e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="emailContato">Email (Opcional)</Label>
                  <Input
                    id="emailContato"
                    type="email"
                    placeholder="contato@exemplo.com"
                    value={emailContato}
                    onChange={(e) => setEmailContato(e.target.value)}
                    className={errors.emailContato ? 'border-red-500' : ''}
                  />
                  {errors.emailContato && (
                    <p className="text-sm text-red-500">{errors.emailContato}</p>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Painel Lateral - Resumo */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Informações do Chamado</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              
              {/* Status Atual */}
              <div className="space-y-2">
                <Label className="text-sm text-muted-foreground">Status Atual</Label>
                <p className="text-sm">
                  {chamado.status === 'aberto' && 'Aberto'}
                  {chamado.status === 'atribuido' && 'Atribuído'}
                  {chamado.status === 'em_andamento' && 'Em Andamento'}
                  {chamado.status === 'aguardando_cliente' && 'Aguardando Cliente'}
                  {chamado.status === 'resolvido' && 'Resolvido'}
                  {chamado.status === 'fechado' && 'Fechado'}
                </p>
              </div>

              {/* Criado por */}
              <div className="space-y-2">
                <Label className="text-sm text-muted-foreground">Criado por</Label>
                <p className="text-sm">{usuario?.nome}</p>
              </div>

              {/* Data de criação */}
              <div className="space-y-2">
                <Label className="text-sm text-muted-foreground">Data de criação</Label>
                <p className="text-sm">
                  {new Date(chamado.createdAt).toLocaleString('pt-BR')}
                </p>
              </div>

              {/* Aviso */}
              <Alert>
                <AlertTriangle className="h-4 w-4" />
                <AlertDescription className="text-xs">
                  Alterações nas informações básicas do chamado não afetam o status ou atribuição.
                  Para mudanças de status, use a página de detalhes.
                </AlertDescription>
              </Alert>
            </CardContent>
          </Card>

          {/* Ações */}
          <div className="space-y-3">
            <Button 
              onClick={handleSalvar} 
              disabled={loading}
              className="w-full"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  Salvando...
                </>
              ) : (
                <>
                  <Save className="h-4 w-4 mr-2" />
                  Salvar Alterações
                </>
              )}
            </Button>
            
            <Link href={`/chamados/${chamado.id}`} className="block">
              <Button variant="outline" className="w-full">
                Cancelar
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
