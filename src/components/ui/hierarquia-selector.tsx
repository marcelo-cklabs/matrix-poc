'use client'

import { useState, useEffect } from 'react'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Building2, MapPin, Users } from 'lucide-react'
import { 
  GrupoEmpresarial, 
  Cliente, 
  Local,
  HierarquiaInfo 
} from '@/types'

interface HierarquiaSelectorProps {
  // Dados para popular os selects
  gruposEmpresariais: GrupoEmpresarial[]
  clientes: Cliente[]
  locais?: Local[]
  
  // Valores selecionados (controlado)
  grupoSelecionado?: string
  clienteSelecionado?: string
  localSelecionado?: string
  
  // Callbacks para mudanças
  onGrupoChange?: (grupoId: string | undefined) => void
  onClienteChange?: (clienteId: string) => void
  onLocalChange?: (localId: string | undefined) => void
  
  // Configurações
  incluirLocal?: boolean
  obrigatorioCliente?: boolean
  mostrarTitulo?: boolean
  compacto?: boolean
  
  // Estado de loading
  loading?: boolean
}

export function HierarquiaSelector({
  gruposEmpresariais,
  clientes,
  locais = [],
  grupoSelecionado,
  clienteSelecionado,
  localSelecionado,
  onGrupoChange,
  onClienteChange,
  onLocalChange,
  incluirLocal = false,
  obrigatorioCliente = true,
  mostrarTitulo = true,
  compacto = false,
  loading = false
}: HierarquiaSelectorProps) {
  
  // Estados internos para filtros dinâmicos
  const [clientesFiltrados, setClientesFiltrados] = useState<Cliente[]>([])
  const [locaisFiltrados, setLocaisFiltrados] = useState<Local[]>([])
  
  // Estado de informações da hierarquia selecionada
  const [hierarquiaInfo, setHierarquiaInfo] = useState<HierarquiaInfo | null>(null)

  // Filtrar clientes quando grupo for selecionado
  useEffect(() => {
    if (grupoSelecionado) {
      const clientesDoGrupo = clientes.filter(c => c.grupoEmpresarialId === grupoSelecionado)
      setClientesFiltrados(clientesDoGrupo)
      
      // Reset seleção de cliente se não for mais válida
      if (onClienteChange && clienteSelecionado) {
        const clienteAindaValido = clientesDoGrupo.some(c => c.id === clienteSelecionado)
        if (!clienteAindaValido) {
          onClienteChange('')
        }
      }
    } else {
      setClientesFiltrados(clientes)
    }
  }, [grupoSelecionado, clientes, clienteSelecionado, onClienteChange])

  // Filtrar locais quando cliente for selecionado
  useEffect(() => {
    if (clienteSelecionado) {
      const cliente = clientes.find(c => c.id === clienteSelecionado)
      const locaisDoCliente = cliente?.locais || []
      setLocaisFiltrados(locaisDoCliente)
      
      // Reset local se não for mais válido
      if (onLocalChange && localSelecionado) {
        const localAindaValido = locaisDoCliente.some(l => l.id === localSelecionado)
        if (!localAindaValido) {
          onLocalChange(undefined)
        }
      }
    } else {
      setLocaisFiltrados([])
    }
  }, [clienteSelecionado, clientes, localSelecionado, onLocalChange])

  // Atualizar informações da hierarquia
  useEffect(() => {
    if (clienteSelecionado) {
      const cliente = clientes.find(c => c.id === clienteSelecionado)
      const grupo = grupoSelecionado ? gruposEmpresariais.find(g => g.id === grupoSelecionado) : undefined
      const local = localSelecionado ? locaisFiltrados.find(l => l.id === localSelecionado) : undefined
      
      if (cliente) {
        setHierarquiaInfo({
          grupoEmpresarial: grupo ? { id: grupo.id, nome: grupo.nome } : undefined,
          cliente: { id: cliente.id, nome: cliente.nome },
          local: local ? { id: local.id, numero: local.numero } : undefined
        })
      }
    } else {
      setHierarquiaInfo(null)
    }
  }, [grupoSelecionado, clienteSelecionado, localSelecionado, gruposEmpresariais, clientes, locaisFiltrados])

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
              value={grupoSelecionado || 'none'}
              onValueChange={(value) => onGrupoChange?.(value === 'none' ? undefined : value)}
            >
              <SelectTrigger id="grupo">
                <SelectValue placeholder="Selecione um grupo..." />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="none">Nenhum Grupo</SelectItem>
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
              value={clienteSelecionado || 'none'}
              onValueChange={(value) => onClienteChange?.(value === 'none' ? '' : value)}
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

          {/* Local (Opcional, se incluirLocal = true) */}
          {incluirLocal && (
            <div className="space-y-2">
              <Label htmlFor="local" className="flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                Local (Opcional)
              </Label>
              <Select
                value={localSelecionado || 'none'}
                onValueChange={(value) => onLocalChange?.(value === 'none' ? undefined : value)}
                disabled={!clienteSelecionado || locaisFiltrados.length === 0}
              >
                <SelectTrigger id="local">
                  <SelectValue 
                    placeholder={
                      !clienteSelecionado 
                        ? "Selecione um cliente primeiro" 
                        : locaisFiltrados.length === 0
                        ? "Nenhum local disponível"
                        : "Selecione um local..."
                    } 
                  />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="none">Nenhum Local</SelectItem>
                  {locaisFiltrados
                    .filter(l => l.ativo)
                    .map(local => (
                      <SelectItem key={local.id} value={local.id}>
                        <div className="flex flex-col">
                          <span>Local {local.numero}</span>
                          {local.descricao && (
                            <span className="text-xs text-muted-foreground">
                              {local.descricao}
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
              {hierarquiaInfo.local && (
                <div>
                  <span className="font-medium">Local:</span> {hierarquiaInfo.local.numero}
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
  const [localSelecionado, setLocalSelecionado] = useState<string | undefined>()

  const resetHierarquia = () => {
    setGrupoSelecionado(undefined)
    setClienteSelecionado('')
    setLocalSelecionado(undefined)
  }

  const setHierarquiaCompleta = (data: {
    grupo?: string
    cliente: string
    local?: string
  }) => {
    setGrupoSelecionado(data.grupo)
    setClienteSelecionado(data.cliente)
    setLocalSelecionado(data.local)
  }

  return {
    grupoSelecionado,
    clienteSelecionado,
    localSelecionado,
    setGrupoSelecionado,
    setClienteSelecionado,
    setLocalSelecionado,
    resetHierarquia,
    setHierarquiaCompleta,
    hierarquiaValida: !!clienteSelecionado
  }
}
