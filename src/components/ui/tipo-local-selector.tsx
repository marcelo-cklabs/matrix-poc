'use client'

import { useState, useEffect } from 'react'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { MapPin, Building, Home, Utensils, AlertCircle } from 'lucide-react'
import { TipoLocal, CategoriaSuite } from '@/types'

interface TipoLocalSelectorProps {
  // Dados
  tiposLocal: TipoLocal[]
  categoriasSuite: CategoriaSuite[]
  
  // Valores controlados
  tipoLocalSelecionado?: string
  categoriaSuiteSelecionada?: string
  
  // Callbacks
  onTipoLocalChange?: (tipoLocalId: string) => void
  onCategoriaSuiteChange?: (categoriaSuiteId: string | undefined) => void
  
  // Configurações
  obrigatorioTipoLocal?: boolean
  obrigatorioCategoriaSuite?: boolean
  mostrarDescricao?: boolean
  compacto?: boolean
  disabled?: boolean
  
  // Customização
  placeholder?: string
  errorMessage?: string
}

// Ícones para cada tipo de local
const iconesPorTipo: Record<string, any> = {
  'Suite': Home,
  'Recepção': Building,
  'Lavanderia': Building,
  'Cozinha': Utensils,
  'default': MapPin
}

export function TipoLocalSelector({
  tiposLocal,
  categoriasSuite,
  tipoLocalSelecionado,
  categoriaSuiteSelecionada,
  onTipoLocalChange,
  onCategoriaSuiteChange,
  obrigatorioTipoLocal = true,
  obrigatorioCategoriaSuite = false,
  mostrarDescricao = true,
  compacto = false,
  disabled = false,
  placeholder = "Selecione um tipo de local...",
  errorMessage
}: TipoLocalSelectorProps) {
  
  // Estado local para informações do tipo selecionado
  const [tipoSelecionadoInfo, setTipoSelecionadoInfo] = useState<TipoLocal | null>(null)
  const [mostrarCategoriaSuite, setMostrarCategoriaSuite] = useState(false)
  
  // Atualizar informações quando tipo local for selecionado
  useEffect(() => {
    if (tipoLocalSelecionado) {
      const tipo = tiposLocal.find(t => t.id === tipoLocalSelecionado)
      setTipoSelecionadoInfo(tipo || null)
      
      // Verificar se deve mostrar categoria de suite
      const deveMostrarCategoria = tipo?.nome === 'Suite'
      setMostrarCategoriaSuite(deveMostrarCategoria)
      
      // Se mudou de Suite para outro tipo, limpar categoria selecionada
      if (!deveMostrarCategoria && categoriaSuiteSelecionada) {
        onCategoriaSuiteChange?.(undefined)
      }
      
      // Se mudou para Suite e categoria é obrigatória mas não está selecionada
      if (deveMostrarCategoria && obrigatorioCategoriaSuite && !categoriaSuiteSelecionada) {
        // Pode disparar um callback ou mostrar warning
      }
    } else {
      setTipoSelecionadoInfo(null)
      setMostrarCategoriaSuite(false)
      if (categoriaSuiteSelecionada) {
        onCategoriaSuiteChange?.(undefined)
      }
    }
  }, [tipoLocalSelecionado, tiposLocal, categoriaSuiteSelecionada, onCategoriaSuiteChange, obrigatorioCategoriaSuite])
  
  // Filtrar apenas tipos ativos
  const tiposAtivos = tiposLocal.filter(tipo => tipo.ativo)
  
  // Validação: verificar se categoria é obrigatória para Suite
  const validacaoCategoriaSuite = mostrarCategoriaSuite && obrigatorioCategoriaSuite && !categoriaSuiteSelecionada
  
  return (
    <div className={`space-y-4 ${compacto ? 'space-y-2' : ''}`}>
      
      {/* Seleção de Tipo de Local */}
      <div className="space-y-2">
        <Label htmlFor="tipo-local" className="flex items-center gap-2">
          <MapPin className="h-4 w-4" />
          Tipo de Local
          {obrigatorioTipoLocal && <span className="text-red-500">*</span>}
        </Label>
        
        <Select
          value={tipoLocalSelecionado || 'none'}
          onValueChange={(value) => onTipoLocalChange?.(value === 'none' ? '' : value)}
          disabled={disabled || tiposAtivos.length === 0}
        >
          <SelectTrigger 
            id="tipo-local"
            className={errorMessage ? 'border-red-500' : ''}
          >
            <SelectValue 
              placeholder={
                tiposAtivos.length === 0 
                  ? "Nenhum tipo disponível" 
                  : placeholder
              } 
            />
          </SelectTrigger>
          <SelectContent>
            {!obrigatorioTipoLocal && (
              <SelectItem value="none">Nenhum tipo selecionado</SelectItem>
            )}
            {tiposAtivos.map(tipo => {
              const IconeComponente = iconesPorTipo[tipo.nome] || iconesPorTipo.default
              
              return (
                <SelectItem key={tipo.id} value={tipo.id}>
                  <div className="flex items-center gap-2">
                    <IconeComponente className="h-4 w-4" />
                    <div className="flex flex-col">
                      <span className="font-medium">{tipo.nome}</span>
                      {mostrarDescricao && !compacto && (
                        <span className="text-xs text-muted-foreground">
                          {tipo.descricao}
                        </span>
                      )}
                    </div>
                  </div>
                </SelectItem>
              )
            })}
          </SelectContent>
        </Select>
        
        {/* Mensagem de erro */}
        {errorMessage && (
          <p className="text-sm text-red-500 flex items-center gap-1">
            <AlertCircle className="h-4 w-4" />
            {errorMessage}
          </p>
        )}
      </div>
      
      {/* Informações do Tipo Selecionado */}
      {tipoSelecionadoInfo && mostrarDescricao && !compacto && (
        <div className="p-3 bg-muted/50 rounded-md">
          <div className="flex items-start gap-2">
            {(() => {
              const IconeComponente = iconesPorTipo[tipoSelecionadoInfo.nome] || iconesPorTipo.default
              return <IconeComponente className="h-5 w-5 mt-0.5" />
            })()}
            <div className="flex-1">
              <h4 className="font-medium text-sm">{tipoSelecionadoInfo.nome}</h4>
              <p className="text-xs text-muted-foreground mt-1">
                {tipoSelecionadoInfo.descricao}
              </p>
              {tipoSelecionadoInfo.nome === 'Suite' && (
                <Badge variant="outline" className="mt-2 text-xs">
                  Requer categoria de suíte
                </Badge>
              )}
            </div>
          </div>
        </div>
      )}
      
      {/* Seleção de Categoria de Suite (condicional) */}
      {mostrarCategoriaSuite && (
        <div className="space-y-2">
          <Label htmlFor="categoria-suite" className="flex items-center gap-2">
            <Home className="h-4 w-4" />
            Categoria de Suíte
            {obrigatorioCategoriaSuite && <span className="text-red-500">*</span>}
          </Label>
          
          <Select
            value={categoriaSuiteSelecionada || 'none'}
            onValueChange={(value) => onCategoriaSuiteChange?.(value === 'none' ? undefined : value)}
            disabled={disabled}
          >
            <SelectTrigger 
              id="categoria-suite"
              className={validacaoCategoriaSuite ? 'border-orange-500' : ''}
            >
              <SelectValue placeholder="Selecione uma categoria de suíte..." />
            </SelectTrigger>
            <SelectContent>
              {!obrigatorioCategoriaSuite && (
                <SelectItem value="none">Nenhuma categoria</SelectItem>
              )}
              {categoriasSuite.map(categoria => (
                <SelectItem key={categoria.id} value={categoria.id}>
                  <div className="flex items-center gap-2">
                    <div className="flex flex-col">
                      <span className="font-medium">{categoria.nome}</span>
                      <div className="flex items-center gap-1">
                        <span className="text-xs text-muted-foreground">
                          {categoria.descricao}
                        </span>
                        {categoria.categoriaGlobal && (
                          <Badge variant="secondary" className="text-xs">
                            Global
                          </Badge>
                        )}
                      </div>
                    </div>
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          
          {/* Validação de categoria obrigatória */}
          {validacaoCategoriaSuite && (
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>
                Categoria de suíte é obrigatória para locais do tipo "Suite"
              </AlertDescription>
            </Alert>
          )}
        </div>
      )}
      
      {/* Informação sobre categoria obrigatória */}
      {tipoSelecionadoInfo?.nome === 'Suite' && !compacto && (
        <Alert>
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>
            Locais do tipo "Suite" devem ter uma categoria específica para melhor organização.
          </AlertDescription>
        </Alert>
      )}
    </div>
  )
}

// Hook customizado para usar o componente
export function useTipoLocalSelector() {
  const [tipoLocalSelecionado, setTipoLocalSelecionado] = useState<string>('')
  const [categoriaSuiteSelecionada, setCategoriaSuiteSelecionada] = useState<string | undefined>()
  
  // Função para resetar seleções
  const resetSelecoes = () => {
    setTipoLocalSelecionado('')
    setCategoriaSuiteSelecionada(undefined)
  }
  
  // Função para definir valores programaticamente
  const setSelecoes = (data: {
    tipoLocal: string
    categoriaSuite?: string
  }) => {
    setTipoLocalSelecionado(data.tipoLocal)
    setCategoriaSuiteSelecionada(data.categoriaSuite)
  }
  
  // Verificar se seleção está válida
  const isValido = (obrigatorioCategoriaSuite: boolean = false) => {
    if (!tipoLocalSelecionado) return false
    
    // Se tipo é Suite e categoria é obrigatória
    if (obrigatorioCategoriaSuite && tipoLocalSelecionado === 'Suite' && !categoriaSuiteSelecionada) {
      return false
    }
    
    return true
  }
  
  return {
    tipoLocalSelecionado,
    categoriaSuiteSelecionada,
    setTipoLocalSelecionado,
    setCategoriaSuiteSelecionada,
    resetSelecoes,
    setSelecoes,
    isValido,
    dadosCompletos: {
      tipoLocalId: tipoLocalSelecionado,
      categoriaSuiteId: categoriaSuiteSelecionada
    }
  }
}
