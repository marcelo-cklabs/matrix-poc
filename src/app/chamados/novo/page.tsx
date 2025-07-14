'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { useAuth, ProtectedRoute } from '@/components/auth/auth-system'
import { HierarquiaSelector, useHierarquiaSelector } from '@/components/ui/hierarquia-selector'
import { 
  ArrowLeft, 
  Save, 
  AlertTriangle,
  User,
  Building2,
  Phone,
  Mail,
  Monitor,
  FileText
} from 'lucide-react'
import { gruposEmpresariais, clientes, unidadesCliente, suites, equipamentos } from '@/data'
import Link from 'next/link'

export default function NovoChamadoPage() {
  return (
    <ProtectedRoute>
      <NovoChamadoContent />
    </ProtectedRoute>
  )
}

function NovoChamadoContent() {
  const router = useRouter()
  const { usuario } = useAuth()
  const {
    grupoSelecionado,
    clienteSelecionado,
    unidadeSelecionada,
    suiteSelecionada,
    setGrupoSelecionado,
    setClienteSelecionado,
    setUnidadaSelecionada,
    setSuiteSelecionada,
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

  // Obter equipamentos da unidade selecionada
  const equipamentosDisponiveis = unidadeSelecionada 
    ? equipamentos.filter(eq => eq.unidadeClienteId === unidadaSelecionada)
    : []

  // Obter equipamentos da suíte selecionada
  const equipamentosSuite = suiteSelecionada 
    ? equipamentosDisponiveis.filter(eq => eq.suiteId === suiteSelecionada)
    : []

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
    if (emailContato && !/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(emailContato)) {
      novosErrors.emailContato = 'Email inválido'
    }

    setErrors(novosErrors)
    return Object.keys(novosErrors).length === 0
  }

  // Função para salvar o chamado
  const handleSalvar = async () => {
    if (!validarFormulario()) {
      return
    }

    setLoading(true)

    try {
      // Simular envio para API
      await new Promise(resolve => setTimeout(resolve, 1500))

      // Dados do novo chamado
      const novoChamado = {
        id: `chamado-${Date.now()}`,
        clienteId: clienteSelecionado,
        unidadeClienteId: unidadeSelecionada || '',
        suiteId: suiteSelecionada || undefined,
        equipamentoId: equipamentoId || undefined,
        titulo: titulo.trim(),
        descricao: descricao.trim(),
        categoria,
        prioridade,
        nomeContato: nomeContato.trim(),
        telefoneContato: telefoneContato.trim() || undefined,
        emailContato: emailContato.trim() || undefined,
        status: 'aberto' as const,
        abertoPor: usuario?.id || '',
        dataAbertura: new Date().toISOString(),
        historico: [],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        createdBy: usuario?.id || '',
        updatedBy: usuario?.id || ''
      }

      console.log('Novo chamado criado:', novoChamado)

      // Redirecionar para a lista de chamados
      router.push('/chamados')
    } catch (error) {
      console.error('Erro ao criar chamado:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link href="/chamados">
          <Button variant="ghost" size="sm">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Voltar
          </Button>
        </Link>
        <div>
          <h1 className="text-3xl font-bold text-foreground">Novo Chamado</h1>
          <p className="text-muted-foreground">
            Registre um novo chamado de suporte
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
            unidadesCliente={unidadesCliente}
            suites={suites}
            grupoSelecionado={grupoSelecionado}
            clienteSelecionado={clienteSelecionado}
            unidadaSelecionada={unidadeSelecionada}
            suiteSelecionada={suiteSelecionada}
            onGrupoChange={setGrupoSelecionado}
            onClienteChange={setClienteSelecionado}
            onUnidadeChange={setUnidadaSelecionada}
            onSuiteChange={setSuiteSelecionada}
            incluirSuite={true}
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
                <AlertTriangle className="h-5 w-5" />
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
                  placeholder="Descreva o problema em detalhes, incluindo quando começou, o que estava acontecendo antes do problema ocorrer, e qualquer erro específico..."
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
                  <Select value={equipamentoId} onValueChange={setEquipamentoId}>
                    <SelectTrigger>
                      <SelectValue placeholder="Selecione um equipamento específico..." />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="">Nenhum equipamento específico</SelectItem>
                      {(suiteSelecionada ? equipamentosSuite : equipamentosDisponiveis).map(equipamento => (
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
              <CardTitle className="text-lg">Resumo do Chamado</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              
              {/* Cliente Selecionado */}
              {clienteSelecionado && (
                <div className="space-y-2">
                  <Label className="text-sm text-muted-foreground">Cliente</Label>
                  <div className="flex items-center gap-2">
                    <Building2 className="h-4 w-4" />
                    <span className="text-sm">
                      {clientes.find(c => c.id === clienteSelecionado)?.nome}
                    </span>
                  </div>
                </div>
              )}

              {/* Unidade Selecionada */}
              {unidadaSelecionada && (
                <div className="space-y-2">
                  <Label className="text-sm text-muted-foreground">Unidade</Label>
                  <div className="flex items-center gap-2">
                    <Building2 className="h-4 w-4" />
                    <span className="text-sm">
                      {unidadesCliente.find(u => u.id === unidadaSelecionada)?.nome}
                    </span>
                  </div>
                </div>
              )}

              {/* Suíte Selecionada */}
              {suiteSelecionada && (
                <div className="space-y-2">
                  <Label className="text-sm text-muted-foreground">Suíte</Label>
                  <div className="flex items-center gap-2">
                    <FileText className="h-4 w-4" />
                    <span className="text-sm">
                      Suíte {suites.find(s => s.id === suiteSelecionada)?.numero}
                    </span>
                  </div>
                </div>
              )}

              {/* Equipamento Selecionado */}
              {equipamentoId && (
                <div className="space-y-2">
                  <Label className="text-sm text-muted-foreground">Equipamento</Label>
                  <div className="flex items-center gap-2">
                    <Monitor className="h-4 w-4" />
                    <span className="text-sm">
                      {equipamentos.find(e => e.id === equipamentoId)?.codigo}
                    </span>
                  </div>
                </div>
              )}

              {/* Categoria e Prioridade */}
              {(categoria || prioridade) && (
                <div className="space-y-2">
                  <Label className="text-sm text-muted-foreground">Classificação</Label>
                  <div className="space-y-1">
                    {categoria && (
                      <div className="text-sm">
                        <span className="font-medium">Categoria:</span> {categoria === 'hardware' ? 'Hardware' : 'Software'}
                      </div>
                    )}
                    {prioridade && (
                      <div className="text-sm">
                        <span className="font-medium">Prioridade:</span> {prioridade.charAt(0).toUpperCase() + prioridade.slice(1)}
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Contato */}
              {nomeContato && (
                <div className="space-y-2">
                  <Label className="text-sm text-muted-foreground">Contato</Label>
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <User className="h-4 w-4" />
                      <span className="text-sm">{nomeContato}</span>
                    </div>
                    {telefoneContato && (
                      <div className="flex items-center gap-2">
                        <Phone className="h-4 w-4" />
                        <span className="text-sm">{telefoneContato}</span>
                      </div>
                    )}
                    {emailContato && (
                      <div className="flex items-center gap-2">
                        <Mail className="h-4 w-4" />
                        <span className="text-sm">{emailContato}</span>
                      </div>
                    )}
                  </div>
                </div>
              )}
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
                <>Criando Chamado...</>
              ) : (
                <>
                  <Save className="h-4 w-4 mr-2" />
                  Criar Chamado
                </>
              )}
            </Button>
            
            <Link href="/chamados" className="block">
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
