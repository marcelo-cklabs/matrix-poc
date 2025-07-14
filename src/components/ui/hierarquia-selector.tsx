'use client'

import { useState, useEffect } from 'react'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Building2, MapPin, Users } from 'lucide-react'
import { 
  GrupoEmpresarial, 
  Cliente, 
  UnidadeCliente, 
  Suite,
  HierarquiaInfo 
} from '@/types'

interface HierarquiaSelectorProps {
  // Dados para popular os selects
  gruposEmpresariais: GrupoEmpresarial[]
  clientes: Cliente[]
  unidadesCliente: UnidadeCliente[]
  suites?: Suite[]
  
  // Valores selecionados (controlado)
  grupoSelecionado?: string
  clienteSelecionado?: string
  unidadeSelecionada?: string
  suiteSelecionada?: string
  
  // Callbacks para mudanças
  onGrupoChange?: (grupoId: string | undefined) => void
  onClienteChange?: (clienteId: string) => void
  onUnidadeChange?: (unidadeId: string | undefined) => void
  onSuiteChange?: (suiteId: string | undefined) => void
  
  // Configurações
  incluirSuite?: boolean
  obrigatorioCliente?: boolean
  obrigatorioUnidade?: boolean
  mostrarTitulo?: boolean
  compacto?: boolean
  
  // Estado de loading
  loading?: boolean
}

export function HierarquiaSelector({
  gruposEmpresariais,
  clientes,
  unidadesCliente,
  suites = [],
  grupoSelecionado,
  clienteSelecionado,
  unidadeSelecionada,
  suiteSelecionada,
  onGrupoChange,
  onClienteChange,
  onUnidadeChange,
  onSuiteChange,
  incluirSuite = false,
  obrigatorioCliente = true,
  obrigatorioUnidade = false,
  mostrarTitulo = true,
  compacto = false,
  loading = false
}: HierarquiaSelectorProps) {
  
  // Estados internos para filtros dinâmicos
  const [clientesFiltrados, setClientesFiltrados] = useState<Cliente[]>([])
  const [unidadesFiltradas, setUnidadesFiltradas] = useState<UnidadeCliente[]>([])
  const [suitesFiltradas, setSuitesFiltradas] = useState<Suite[]>([])
  
  // Estado de informações da hierarquia selecionada
  const [hierarquiaInfo, setHierarquiaInfo] = useState<HierarquiaInfo | null>(null)

  // Filtrar clientes quando grupo for selecionado
  useEffect(() => {
    if (grupoSelecionado) {
      const clientesDoGrupo = clientes.filter(c => c.grupoEmpresarialId === grupoSelecionado)
      setClientesFiltrados(clientesDoGrupo)
    } else {
      setClientesFiltrados(clientes)
    }
    
    // Reset seleções dependentes quando grupo mudar
    if (onClienteChange && clienteSelecionado) {
      const clienteAindaValido = clientesFiltrados.some(c => c.id === clienteSelecionado)
      if (!clienteAindaValido) {
        onClienteChange('')
      }
    }
  }, [grupoSelecionado, clientes, clienteSelecionado])

  // Filtrar unidades quando cliente for selecionado
  useEffect(() => {
    if (clienteSelecionado) {
      const unidadesDoCliente = unidadesCliente.filter(u => u.clienteId === clienteSelecionado)
      setUnidadesFiltradas(unidadesDoCliente)
    } else {
      setUnidadesFiltradas([])
    }
    
    // Reset unidade se não for mais válida
    if (onUnidadeChange && unidadaSelecionada) {
      const unidadeAindaValida = unidadesFiltradas.some(u => u.id === unidadaSelecionada)
      if (!unidadeAindaValida) {
        onUnidadeChange(undefined)
      }
    }
  }, [clienteSelecionado, unidadesCliente, unidadaSelecionada])

  // Filtrar suítes quando unidade for selecionada
  useEffect(() => {
    if (unidadaSelecionada && incluirSuite) {
      const suitesComUnidade = suites.filter(s => s.unidadeClienteId === unidadaSelecionada)
      setSuitesFiltradas(suitesComUnidade)
    } else {
      setSuitesFiltradas([])
    }
    
    // Reset suíte se não for mais válida
    if (onSuiteChange && suiteSelecionada) {
      const suiteAindaValida = suitesFiltradas.some(s => s.id === suiteSelecionada)
      if (!suiteAindaValida) {
        onSuiteChange(undefined)
      }
    }
  }, [unidadaSelecionada, suites, incluirSuite, suiteSelecionada])

  // Atualizar informações da hierarquia
  useEffect(() => {
    if (clienteSelecionado) {
      const cliente = clientes.find(c => c.id === clienteSelecionado)
      const grupo = grupoSelecionado ? gruposEmpresariais.find(g => g.id === grupoSelecionado) : undefined
      const unidade = unidadaSelecionada ? unidadesCliente.find(u => u.id === unidadaSelecionada) : undefined
      const suite = suiteSelecionada ? suites.find(s => s.id === suiteSelecionada) : undefined
      
      if (cliente) {
        setHierarquiaInfo({
          grupoEmpresarial: grupo ? { id: grupo.id, nome: grupo.nome } : undefined,
          cliente: { id: cliente.id, nome: cliente.nome },
          unidadeCliente: unidade ? { id: unidade.id, nome: unidade.nome } : undefined,
          suite: suite ? { id: suite.id, numero: suite.numero } : undefined
        })
      }
    } else {
      setHierarquiaInfo(null)
    }
  }, [grupoSelecionado, clienteSelecionado, unidadaSelecionada, suiteSelecionada, gruposEmpresariais, clientes, unidadesCliente, suites])

  if (loading) {
    return (
      <Card className={compacto ? 'p-4' : ''}>
        {mostrarTitulo && (
          <CardHeader className={compacto ? 'pb-3' : ''}>
            <CardTitle className="flex items-center gap-2 text-lg">
              <Building2 className="h-5 w-5" />
              Seleção Hierárquica
            </CardTitle>
          </CardHeader>
        )}
        <CardContent className={compacto ? 'pt-0' : ''}>
          <div className="animate-pulse space-y-4">
            <div className="h-10 bg-muted rounded" />
            <div className="h-10 bg-muted rounded" />
            <div className="h-10 bg-muted rounded" />
          </div>
        </CardContent>
      </Card>
    )
  }

  const Container = mostrarTitulo ? Card : 'div'
  const Content = mostrarTitulo ? CardContent : 'div'

  return (
    <Container className={compacto ? 'p-4' : ''}>
      {mostrarTitulo && (
        <CardHeader className={compacto ? 'pb-3' : ''}>
          <CardTitle className="flex items-center gap-2 text-lg">
            <Building2 className="h-5 w-5" />
            Seleção Hierárquica
          </CardTitle>
        </CardHeader>
      )}
      
      <Content className={compacto ? 'pt-0' : ''}>
        <div className={`grid gap-4 ${compacto ? 'grid-cols-1' : 'grid-cols-1 md:grid-cols-2'}`}>
          
          {/* Grupo Empresarial (Opcional) */}
          <div className="space-y-2">
            <Label htmlFor="grupo" className="flex items-center gap-2">
              <Users className="h-4 w-4" />
              Grupo Empresarial (Opcional)
            </Label>
            <Select
              value={grupoSelecionado || ''}
              onValueChange={(value) => onGrupoChange?.(value || undefined)}
            >
              <SelectTrigger id="grupo">
                <SelectValue placeholder="Selecione um grupo..." />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="">Nenhum Grupo</SelectItem>
                {gruposEmpresariais
                  .filter(g => g.ativo)
                  .map(grupo => (
                    <SelectItem key={grupo.id} value={grupo.id}>
                      {grupo.nome}
                    </SelectItem>
                  ))
                }
              </SelectContent>
            </Select>
          </div>

          {/* Cliente (Obrigatório por padrão) */}
          <div className="space-y-2">
            <Label htmlFor="cliente" className="flex items-center gap-2">
              <Building2 className="h-4 w-4" />
              Cliente {obrigatorioCliente && <span className="text-red-500">*</span>}
            </Label>
            <Select
              value={clienteSelecionado || ''}
              onValueChange={(value) => onClienteChange?.(value)}
              disabled={clientesFiltrados.length === 0}
            >
              <SelectTrigger id="cliente">
                <SelectValue 
                  placeholder={
                    clientesFiltrados.length === 0 
                      ? "Nenhum cliente disponível" 
                      : "Selecione um cliente..."
                  } 
                />
              </SelectTrigger>
              <SelectContent>
                {clientesFiltrados
                  .filter(c => c.ativo)
                  .map(cliente => (
                    <SelectItem key={cliente.id} value={cliente.id}>
                      <div className="flex flex-col">
                        <span>{cliente.nome}</span>
                        <span className="text-xs text-muted-foreground">
                          CNPJ: {cliente.cnpj}
                        </span>
                      </div>
                    </SelectItem>
                  ))
                }
              </SelectContent>
            </Select>
          </div>

          {/* Unidade de Cliente */}
          <div className="space-y-2">
            <Label htmlFor="unidade" className="flex items-center gap-2">
              <MapPin className="h-4 w-4" />
              Unidade {obrigatorioUnidade && <span className="text-red-500">*</span>}
            </Label>
            <Select
              value={unidadaSelecionada || ''}
              onValueChange={(value) => onUnidadeChange?.(value || undefined)}
              disabled={!clienteSelecionado || unidadesFiltradas.length === 0}
            >
              <SelectTrigger id="unidade">
                <SelectValue 
                  placeholder={
                    !clienteSelecionado 
                      ? "Selecione um cliente primeiro" 
                      : unidadesFiltradas.length === 0
                      ? "Nenhuma unidade disponível"
                      : "Selecione uma unidade..."
                  } 
                />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="">Nenhuma Unidade</SelectItem>
                {unidadesFiltradas
                  .filter(u => u.ativo)
                  .map(unidade => (
                    <SelectItem key={unidade.id} value={unidade.id}>
                      <div className="flex flex-col">
                        <span>{unidade.nome}</span>
                        <span className="text-xs text-muted-foreground">
                          {unidade.telefone}
                        </span>
                      </div>
                    </SelectItem>
                  ))
                }
              </SelectContent>
            </Select>
          </div>

          {/* Suíte (Opcional, se incluirSuite = true) */}
          {incluirSuite && (
            <div className="space-y-2">
              <Label htmlFor="suite" className="flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                Suíte (Opcional)
              </Label>
              <Select
                value={suiteSelecionada || ''}
                onValueChange={(value) => onSuiteChange?.(value || undefined)}
                disabled={!unidadaSelecionada || suitesFiltradas.length === 0}
              >
                <SelectTrigger id="suite">
                  <SelectValue 
                    placeholder={
                      !unidadaSelecionada 
                        ? "Selecione uma unidade primeiro" 
                        : suitesFiltradas.length === 0
                        ? "Nenhuma suíte disponível"
                        : "Selecione uma suíte..."
                    } 
                  />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="">Nenhuma Suíte</SelectItem>
                  {suitesFiltradas
                    .filter(s => s.ativo)
                    .map(suite => (
                      <SelectItem key={suite.id} value={suite.id}>
                        <div className="flex flex-col">
                          <span>Suíte {suite.numero}</span>
                          {suite.descricao && (
                            <span className="text-xs text-muted-foreground">
                              {suite.descricao}
                            </span>
                          )}
                        </div>
                      </SelectItem>
                    ))
                  }
                </SelectContent>
              </Select>
            </div>
          )}
        </div>

        {/* Resumo da Hierarquia Selecionada */}
        {hierarquiaInfo && !compacto && (
          <div className="mt-6 p-4 bg-muted/50 rounded-lg">
            <h4 className="font-medium mb-2 text-sm">Hierarquia Selecionada:</h4>
            <div className="text-sm text-muted-foreground space-y-1">
              {hierarquiaInfo.grupoEmpresarial && (
                <div>
                  <span className="font-medium">Grupo:</span> {hierarquiaInfo.grupoEmpresarial.nome}
                </div>
              )}
              <div>
                <span className="font-medium">Cliente:</span> {hierarquiaInfo.cliente.nome}
              </div>
              {hierarquiaInfo.unidadeCliente && (
                <div>
                  <span className="font-medium">Unidade:</span> {hierarquiaInfo.unidadeCliente.nome}
                </div>
              )}
              {hierarquiaInfo.suite && (
                <div>
                  <span className="font-medium">Suíte:</span> {hierarquiaInfo.suite.numero}
                </div>
              )}
            </div>
          </div>
        )}
      </Content>
    </Container>
  )
}

// Hook customizado para usar com o componente
export function useHierarquiaSelector() {
  const [grupoSelecionado, setGrupoSelecionado] = useState<string | undefined>()
  const [clienteSelecionado, setClienteSelecionado] = useState<string>('')
  const [unidadeSelecionada, setUnidadaSelecionada] = useState<string | undefined>()
  const [suiteSelecionada, setSuiteSelecionada] = useState<string | undefined>()

  const resetHierarquia = () => {
    setGrupoSelecionado(undefined)
    setClienteSelecionado('')
    setUnidadaSelecionada(undefined)
    setSuiteSelecionada(undefined)
  }

  const setHierarquiaCompleta = (data: {
    grupo?: string
    cliente: string
    unidade?: string
    suite?: string
  }) => {
    setGrupoSelecionado(data.grupo)
    setClienteSelecionado(data.cliente)
    setUnidadaSelecionada(data.unidade)
    setSuiteSelecionada(data.suite)
  }

  return {
    grupoSelecionado,
    clienteSelecionado,
    unidadaSelecionada,
    suiteSelecionada,
    setGrupoSelecionado,
    setClienteSelecionado,
    setUnidadaSelecionada,
    setSuiteSelecionada,
    resetHierarquia,
    setHierarquiaCompleta,
    hierarquiaValida: !!clienteSelecionado
  }
}
