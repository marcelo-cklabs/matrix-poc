'use client'

import { useState, useEffect } from 'react'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { MapPin, Search, Check, X } from 'lucide-react'
import { Endereco, Pais, Estado, Cidade } from '@/types'

interface EnderecoFormProps {
  // Dados geográficos
  paises: Pais[]
  estados: Estado[]
  cidades: Cidade[]
  
  // Valores do endereço (controlado)
  endereco?: Partial<Endereco>
  
  // Callbacks
  onEnderecoChange?: (endereco: Partial<Endereco>) => void
  onValidacaoChange?: (valido: boolean) => void
  
  // Configurações
  obrigatorio?: boolean
  mostrarTitulo?: boolean
  compacto?: boolean
  buscarCepAutomatico?: boolean
  
  // Estado
  loading?: boolean
  errors?: Record<string, string>
}

export function EnderecoForm({
  paises,
  estados,
  cidades,
  endereco = {},
  onEnderecoChange,
  onValidacaoChange,
  obrigatorio = true,
  mostrarTitulo = true,
  compacto = false,
  buscarCepAutomatico = true,
  loading = false,
  errors = {}
}: EnderecoFormProps) {
  
  // Estados locais
  const [enderecoLocal, setEnderecoLocal] = useState<Partial<Endereco>>(endereco)
  const [estadosFiltrados, setEstadosFiltrados] = useState<Estado[]>([])
  const [cidadesFiltradas, setCidadesFiltradas] = useState<Cidade[]>([])
  const [buscandoCep, setBuscandoCep] = useState(false)
  const [cepValido, setCepValido] = useState<boolean | null>(null)
  
  // Sincronizar com prop externa
  useEffect(() => {
    setEnderecoLocal(endereco)
  }, [endereco])

  // Filtrar estados quando país for selecionado
  useEffect(() => {
    if (enderecoLocal.cidadeId) {
      const cidade = cidades.find(c => c.id === enderecoLocal.cidadeId)
      if (cidade) {
        const estadosDisponiveis = estados.filter(e => e.paisId === cidade.paisId)
        setEstadosFiltrados(estadosDisponiveis)
      }
    } else {
      // Por padrão, mostrar estados do Brasil
      const paisBrasil = paises.find(p => p.codigo === 'BR')
      if (paisBrasil) {
        setEstadosFiltrados(estados.filter(e => e.paisId === paisBrasil.id))
      }
    }
  }, [enderecoLocal.cidadeId, paises, estados, cidades])

  // Filtrar cidades quando estado for selecionado
  useEffect(() => {
    const estadoSelecionado = enderecoLocal.cidadeId ? 
      cidades.find(c => c.id === enderecoLocal.cidadeId)?.estadoId : null
    
    if (estadoSelecionado) {
      const cidadesDoEstado = cidades.filter(c => c.estadoId === estadoSelecionado)
      setCidadesFiltradas(cidadesDoEstado)
    } else {
      setCidadesFiltradas([])
    }
  }, [enderecoLocal.cidadeId, cidades])

  // Validar CEP
  const validarCep = (cep: string): boolean => {
    const cepLimpo = cep.replace(/\D/g, '')
    return cepLimpo.length === 8
  }

  // Buscar endereço por CEP (simulado)
  const buscarEnderecoPorCep = async (cep: string) => {
    if (!buscarCepAutomatico || !validarCep(cep)) return

    setBuscandoCep(true)
    setCepValido(null)

    try {
      // Simular busca de CEP (em produção, usar ViaCEP ou similar)
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // Mock de retorno de CEP válido
      const cepLimpo = cep.replace(/\D/g, '')
      const mockRetorno = {
        logradouro: `Rua Exemplo ${cepLimpo.slice(0, 3)}`,
        bairro: `Bairro ${cepLimpo.slice(3, 6)}`,
        cidadeId: 'cidade-br-017' // Goiânia como padrão
      }

      const novoEndereco = {
        ...enderecoLocal,
        ...mockRetorno,
        codigoPostal: formatarCep(cep)
      }

      setEnderecoLocal(novoEndereco)
      onEnderecoChange?.(novoEndereco)
      setCepValido(true)
      
    } catch (error) {
      setCepValido(false)
    } finally {
      setBuscandoCep(false)
    }
  }

  // Formatar CEP
  const formatarCep = (cep: string): string => {
    const cepLimpo = cep.replace(/\D/g, '')
    return cepLimpo.replace(/(\d{5})(\d{3})/, '$1-$2')
  }

  // Atualizar campo do endereço
  const atualizarCampo = (campo: keyof Endereco, valor: string) => {
    const novoEndereco = { ...enderecoLocal, [campo]: valor }
    setEnderecoLocal(novoEndereco)
    onEnderecoChange?.(novoEndereco)

    // Validar se endereço está completo
    const camposObrigatorios = ['logradouro', 'numero', 'bairro', 'codigoPostal', 'cidadeId']
    const enderecoCompleto = camposObrigatorios.every(c => novoEndereco[c as keyof Endereco])
    onValidacaoChange?.(enderecoCompleto)
  }

  // Manipular mudança de CEP
  const handleCepChange = (valor: string) => {
    const cepFormatado = formatarCep(valor)
    atualizarCampo('codigoPostal', cepFormatado)
    
    if (validarCep(valor)) {
      buscarEnderecoPorCep(valor)
    } else {
      setCepValido(null)
    }
  }

  if (loading) {
    return (
      <Card className={compacto ? 'p-4' : ''}>
        {mostrarTitulo && (
          <CardHeader className={compacto ? 'pb-3' : ''}>
            <CardTitle className="flex items-center gap-2 text-lg">
              <MapPin className="h-5 w-5" />
              Endereço
            </CardTitle>
          </CardHeader>
        )}
        <CardContent className={compacto ? 'pt-0' : ''}>
          <div className="animate-pulse space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="h-10 bg-muted rounded" />
              <div className="h-10 bg-muted rounded" />
              <div className="h-10 bg-muted rounded" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="h-10 bg-muted rounded" />
              <div className="h-10 bg-muted rounded" />
            </div>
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
            <MapPin className="h-5 w-5" />
            Endereço {obrigatorio && <span className="text-red-500">*</span>}
          </CardTitle>
        </CardHeader>
      )}
      
      <Content className={compacto ? 'pt-0' : ''}>
        <div className="space-y-4">
          
          {/* Primeira linha: CEP, Estado, Cidade */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            
            {/* CEP */}
            <div className="space-y-2">
              <Label htmlFor="cep" className="flex items-center gap-2">
                CEP {obrigatorio && <span className="text-red-500">*</span>}
                {buscandoCep && <Search className="h-3 w-3 animate-spin" />}
                {cepValido === true && <Check className="h-3 w-3 text-green-500" />}
                {cepValido === false && <X className="h-3 w-3 text-red-500" />}
              </Label>
              <Input
                id="cep"
                placeholder="00000-000"
                value={enderecoLocal.codigoPostal || ''}
                onChange={(e) => handleCepChange(e.target.value)}
                maxLength={9}
                className={errors.codigoPostal ? 'border-red-500' : ''}
              />
              {errors.codigoPostal && (
                <p className="text-sm text-red-500">{errors.codigoPostal}</p>
              )}
            </div>

            {/* Estado (Select) */}
            <div className="space-y-2">
              <Label htmlFor="estado">
                Estado {obrigatorio && <span className="text-red-500">*</span>}
              </Label>
              <Select
                value={
                  enderecoLocal.cidadeId ? 
                    cidades.find(c => c.id === enderecoLocal.cidadeId)?.estadoId || '' : 
                    ''
                }
                onValueChange={(estadoId) => {
                  // Reset cidade quando estado mudar
                  atualizarCampo('cidadeId', '')
                }}
              >
                <SelectTrigger id="estado">
                  <SelectValue placeholder="Selecione o estado..." />
                </SelectTrigger>
                <SelectContent>
                  {estadosFiltrados.map(estado => (
                    <SelectItem key={estado.id} value={estado.id}>
                      {estado.nome} ({estado.sigla})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Cidade (Select) */}
            <div className="space-y-2">
              <Label htmlFor="cidade">
                Cidade {obrigatorio && <span className="text-red-500">*</span>}
              </Label>
              <Select
                value={enderecoLocal.cidadeId || ''}
                onValueChange={(cidadeId) => atualizarCampo('cidadeId', cidadeId)}
                disabled={cidadesFiltradas.length === 0}
              >
                <SelectTrigger id="cidade">
                  <SelectValue 
                    placeholder={
                      cidadesFiltradas.length === 0 
                        ? "Selecione um estado primeiro" 
                        : "Selecione a cidade..."
                    } 
                  />
                </SelectTrigger>
                <SelectContent>
                  {cidadesFiltradas.map(cidade => (
                    <SelectItem key={cidade.id} value={cidade.id}>
                      {cidade.nome}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.cidadeId && (
                <p className="text-sm text-red-500">{errors.cidadeId}</p>
              )}
            </div>
          </div>

          {/* Segunda linha: Logradouro, Número */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            
            {/* Logradouro */}
            <div className="md:col-span-3 space-y-2">
              <Label htmlFor="logradouro">
                Logradouro {obrigatorio && <span className="text-red-500">*</span>}
              </Label>
              <Input
                id="logradouro"
                placeholder="Rua, Avenida, Travessa..."
                value={enderecoLocal.logradouro || ''}
                onChange={(e) => atualizarCampo('logradouro', e.target.value)}
                className={errors.logradouro ? 'border-red-500' : ''}
              />
              {errors.logradouro && (
                <p className="text-sm text-red-500">{errors.logradouro}</p>
              )}
            </div>

            {/* Número */}
            <div className="space-y-2">
              <Label htmlFor="numero">
                Número {obrigatorio && <span className="text-red-500">*</span>}
              </Label>
              <Input
                id="numero"
                placeholder="123"
                value={enderecoLocal.numero || ''}
                onChange={(e) => atualizarCampo('numero', e.target.value)}
                className={errors.numero ? 'border-red-500' : ''}
              />
              {errors.numero && (
                <p className="text-sm text-red-500">{errors.numero}</p>
              )}
            </div>
          </div>

          {/* Terceira linha: Complemento, Bairro */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            {/* Complemento */}
            <div className="space-y-2">
              <Label htmlFor="complemento">Complemento (Opcional)</Label>
              <Input
                id="complemento"
                placeholder="Apto, Casa, Bloco..."
                value={enderecoLocal.complemento || ''}
                onChange={(e) => atualizarCampo('complemento', e.target.value)}
              />
            </div>

            {/* Bairro */}
            <div className="space-y-2">
              <Label htmlFor="bairro">
                Bairro {obrigatorio && <span className="text-red-500">*</span>}
              </Label>
              <Input
                id="bairro"
                placeholder="Nome do bairro"
                value={enderecoLocal.bairro || ''}
                onChange={(e) => atualizarCampo('bairro', e.target.value)}
                className={errors.bairro ? 'border-red-500' : ''}
              />
              {errors.bairro && (
                <p className="text-sm text-red-500">{errors.bairro}</p>
              )}
            </div>
          </div>

          {/* Preview do endereço completo */}
          {enderecoLocal.logradouro && enderecoLocal.numero && (
            <div className="mt-6 p-4 bg-muted/50 rounded-lg">
              <h4 className="font-medium mb-2 text-sm">Endereço Completo:</h4>
              <div className="text-sm text-muted-foreground">
                {enderecoLocal.logradouro}, {enderecoLocal.numero}
                {enderecoLocal.complemento && `, ${enderecoLocal.complemento}`}
                <br />
                {enderecoLocal.bairro && `${enderecoLocal.bairro} - `}
                {enderecoLocal.cidadeId && (
                  <>
                    {cidades.find(c => c.id === enderecoLocal.cidadeId)?.nome}
                    {estadosFiltrados.find(e => e.id === cidades.find(c => c.id === enderecoLocal.cidadeId)?.estadoId)?.sigla && 
                      ` - ${estadosFiltrados.find(e => e.id === cidades.find(c => c.id === enderecoLocal.cidadeId)?.estadoId)?.sigla}`
                    }
                  </>
                )}
                <br />
                CEP: {enderecoLocal.codigoPostal || 'Não informado'}
              </div>
            </div>
          )}

          {/* Botão para buscar CEP manualmente */}
          {buscarCepAutomatico && enderecoLocal.codigoPostal && !buscandoCep && (
            <div className="flex justify-end">
              <Button 
                type="button" 
                variant="outline" 
                size="sm"
                onClick={() => buscarEnderecoPorCep(enderecoLocal.codigoPostal!)}
                disabled={!validarCep(enderecoLocal.codigoPostal)}
              >
                <Search className="h-4 w-4 mr-2" />
                Buscar Endereço por CEP
              </Button>
            </div>
          )}
        </div>
      </Content>
    </Container>
  )
}

// Hook customizado para usar com o componente
export function useEnderecoForm() {
  const [endereco, setEndereco] = useState<Partial<Endereco>>({})
  const [enderecoValido, setEnderecoValido] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})

  const validarEndereco = (enderecoData: Partial<Endereco>): Record<string, string> => {
    const novosErrors: Record<string, string> = {}

    if (!enderecoData.logradouro?.trim()) {
      novosErrors.logradouro = 'Logradouro é obrigatório'
    }

    if (!enderecoData.numero?.trim()) {
      novosErrors.numero = 'Número é obrigatório'
    }

    if (!enderecoData.bairro?.trim()) {
      novosErrors.bairro = 'Bairro é obrigatório'
    }

    if (!enderecoData.codigoPostal?.trim()) {
      novosErrors.codigoPostal = 'CEP é obrigatório'
    } else if (!/^\d{5}-?\d{3}$/.test(enderecoData.codigoPostal)) {
      novosErrors.codigoPostal = 'CEP deve ter formato 00000-000'
    }

    if (!enderecoData.cidadeId) {
      novosErrors.cidadeId = 'Cidade é obrigatória'
    }

    return novosErrors
  }

  const resetEndereco = () => {
    setEndereco({})
    setEnderecoValido(false)
    setErrors({})
  }

  const setEnderecoCompleto = (novoEndereco: Partial<Endereco>) => {
    setEndereco(novoEndereco)
    const novosErrors = validarEndereco(novoEndereco)
    setErrors(novosErrors)
    setEnderecoValido(Object.keys(novosErrors).length === 0)
  }

  return {
    endereco,
    enderecoValido,
    errors,
    setEndereco: setEnderecoCompleto,
    resetEndereco,
    validarEndereco
  }
}
