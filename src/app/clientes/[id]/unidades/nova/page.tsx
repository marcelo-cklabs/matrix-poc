'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useParams, useRouter } from 'next/navigation'
import { Cliente, Unidade, TipoSuite } from '../../../../types'
import { useRealData } from '../../../../hooks/useRealData'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../../../components/ui/card'
import { Button } from '../../../../components/ui/button'
import { Input } from '../../../../components/ui/input'
import { Label } from '../../../../components/ui/label'
import { Textarea } from '../../../../components/ui/textarea'
import { Badge } from '../../../../components/ui/badge'
import { 
  ArrowLeft,
  Building2, 
  MapPin,
  Save,
  Plus,
  X,
  AlertCircle,
  CheckCircle,
  Loader2,
  Bed
} from 'lucide-react'

interface FormData {
  nome: string
  rua: string
  numero: string
  bairro: string
  cidade: string
  estado: string
  cep: string
  observacoes: string
  suites: {
    tipoSuite: string
    quantidade: number
  }[]
}

const estadosBrasil = [
  'AC', 'AL', 'AP', 'AM', 'BA', 'CE', 'DF', 'ES', 'GO', 'MA',
  'MT', 'MS', 'MG', 'PA', 'PB', 'PR', 'PE', 'PI', 'RJ', 'RN',
  'RS', 'RO', 'RR', 'SC', 'SP', 'SE', 'TO'
]

const tiposSuite = [
  { id: 'standard', nome: 'Standard', descricao: 'Suíte básica com comodidades essenciais' },
  { id: 'luxo', nome: 'Luxo', descricao: 'Suíte premium com amenities extras' },
  { id: 'presidencial', nome: 'Presidencial', descricao: 'Suíte master com máximo conforto' },
  { id: 'hidro', nome: 'Hidro', descricao: 'Suíte com hidromassagem' },
  { id: 'simples', nome: 'Simples', descricao: 'Suíte econômica' },
  { id: 'duplex', nome: 'Duplex', descricao: 'Suíte de dois andares' },
  { id: 'tematica', nome: 'Temática', descricao: 'Suíte com tema específico' }
]

export default function NovaUnidadePage() {
  const params = useParams()
  const router = useRouter()
  const { clientes, loading, error } = useRealData()
  const [cliente, setCliente] = useState<Cliente | null>(null)
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)
  const [formErrors, setFormErrors] = useState<string[]>([])

  const [formData, setFormData] = useState<FormData>({
    nome: '',
    rua: '',
    numero: '',
    bairro: '',
    cidade: '',
    estado: 'GO',
    cep: '',
    observacoes: '',
    suites: [
      { tipoSuite: 'standard', quantidade: 1 }
    ]
  })

  useEffect(() => {
    if (clientes.length > 0 && params.id) {
      const clienteEncontrado = clientes.find(c => c.id === params.id)
      if (clienteEncontrado) {
        setCliente(clienteEncontrado)
      } else {
        setTimeout(() => router.push('/clientes'), 2000)
      }
    }
  }, [clientes, params.id, router])

  const updateFormData = (field: keyof FormData, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }))
    setFormErrors([])
  }

  const addSuiteType = () => {
    setFormData(prev => ({
      ...prev,
      suites: [...prev.suites, { tipoSuite: 'standard', quantidade: 1 }]
    }))
  }

  const removeSuiteType = (index: number) => {
    setFormData(prev => ({
      ...prev,
      suites: prev.suites.filter((_, i) => i !== index)
    }))
  }

  const updateSuiteType = (index: number, field: 'tipoSuite' | 'quantidade', value: string | number) => {
    setFormData(prev => ({
      ...prev,
      suites: prev.suites.map((suite, i) => 
        i === index ? { ...suite, [field]: value } : suite
      )
    }))
  }

  const formatCEP = (value: string) => {
    return value
      .replace(/\D/g, '')
      .replace(/(\d{5})(\d)/, '$1-$2')
      .substr(0, 9)
  }

  const validateForm = (): boolean => {
    const errors: string[] = []

    if (!formData.nome.trim()) errors.push('Nome da unidade é obrigatório')
    if (!formData.rua.trim()) errors.push('Rua é obrigatória')
    if (!formData.numero.trim()) errors.push('Número é obrigatório')
    if (!formData.bairro.trim()) errors.push('Bairro é obrigatório')
    if (!formData.cidade.trim()) errors.push('Cidade é obrigatória')
    if (!formData.estado) errors.push('Estado é obrigatório')
    if (formData.suites.length === 0) errors.push('Pelo menos um tipo de suíte deve ser configurado')
    
    // Validar suítes
    formData.suites.forEach((suite, index) => {
      if (suite.quantidade < 1) {
        errors.push(`Quantidade de suítes ${tiposSuite.find(t => t.id === suite.tipoSuite)?.nome} deve ser maior que 0`)
      }
    })

    // Validar CEP se fornecido
    if (formData.cep && !/^\d{5}-?\d{3}$/.test(formData.cep.replace('-', ''))) {
      errors.push('CEP deve ter o formato 12345-678')
    }

    // Verificar duplicatas de tipos de suíte
    const tiposUsados = formData.suites.map(s => s.tipoSuite)
    const tiposDuplicados = tiposUsados.filter((tipo, index) => tiposUsados.indexOf(tipo) !== index)
    if (tiposDuplicados.length > 0) {
      errors.push('Não é possível ter tipos de suíte duplicados')
    }

    setFormErrors(errors)
    return errors.length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!validateForm() || !cliente) return

    setSaving(true)
    
    try {
      // Simular salvamento (aqui você faria a chamada real para a API)
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      // Simular criação da nova unidade
      const novaUnidade: Unidade = {
        id: `unidade-${Date.now()}`,
        clienteId: cliente.id,
        nome: formData.nome,
        endereco: {
          rua: formData.rua,
          numero: formData.numero,
          bairro: formData.bairro,
          cidade: formData.cidade,
          estado: formData.estado,
          cep: formData.cep || '00000-000'
        },
        suites: []
      }

      // Gerar suítes baseado na configuração
      let suiteCounter = 1
      formData.suites.forEach(suiteConfig => {
        const tipoSuite: TipoSuite = tiposSuite.find(t => t.id === suiteConfig.tipoSuite) || tiposSuite[0]
        
        for (let i = 0; i < suiteConfig.quantidade; i++) {
          novaUnidade.suites.push({
            id: `suite-${novaUnidade.id}-${suiteCounter}`,
            unidadeId: novaUnidade.id,
            numero: suiteCounter.toString().padStart(3, '0'),
            tipoSuite: {
              id: tipoSuite.id,
              nome: tipoSuite.nome,
              descricao: tipoSuite.descricao
            },
            equipamentos: []
          })
          suiteCounter++
        }
      })

      setSaved(true)
      
      // Redirecionar após sucesso
      setTimeout(() => {
        router.push(`/clientes/${cliente.id}/unidades`)
      }, 1500)
      
    } catch (err) {
      setFormErrors(['Erro ao salvar unidade. Tente novamente.'])
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <div className="p-6 space-y-6">
        <div className="flex items-center gap-4">
          <div className="h-10 w-10 bg-muted rounded animate-pulse" />
          <div>
            <div className="h-8 bg-muted rounded w-64 mb-2 animate-pulse" />
            <div className="h-4 bg-muted rounded w-48 animate-pulse" />
          </div>
        </div>
        <Card>
          <CardContent className="pt-6">
            <div className="space-y-4">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="h-10 bg-muted rounded animate-pulse" />
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  if (error || !cliente) {
    return (
      <div className="p-6">
        <Card className="border-destructive">
          <CardContent className="pt-6">
            <div className="flex items-center gap-3 text-destructive mb-4">
              <AlertCircle className="h-5 w-5" />
              <div>
                <h3 className="font-medium">
                  {error ? 'Erro ao carregar dados' : 'Cliente não encontrado'}
                </h3>
                <p className="text-sm text-muted-foreground mt-1">
                  {error || 'O cliente solicitado não existe ou não pôde ser carregado.'}
                </p>
              </div>
            </div>
            <Link href="/clientes">
              <Button variant="outline">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Voltar para Clientes
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    )
  }

  if (saved) {
    return (
      <div className="p-6">
        <Card className="border-green-500">
          <CardContent className="pt-6">
            <div className="flex items-center gap-3 text-green-600 mb-4">
              <CheckCircle className="h-8 w-8" />
              <div>
                <h3 className="text-lg font-medium">Unidade criada com sucesso!</h3>
                <p className="text-sm text-muted-foreground mt-1">
                  A nova unidade foi adicionada ao cliente {cliente.nome}.
                </p>
              </div>
            </div>
            <p className="text-sm text-muted-foreground">
              Redirecionando para a lista de unidades...
            </p>
          </CardContent>
        </Card>
      </div>
    )
  }

  const totalSuites = formData.suites.reduce((total, suite) => total + suite.quantidade, 0)

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link href={`/clientes/${cliente.id}/unidades`}>
          <Button variant="ghost" size="sm">
            <ArrowLeft className="h-4 w-4" />
          </Button>
        </Link>
        
        <div className="flex-1">
          <h1 className="text-3xl font-bold text-foreground">
            Nova Unidade
          </h1>
          <p className="text-muted-foreground">
            Adicionar nova unidade para {cliente.nome}
          </p>
        </div>

        <Badge variant="outline" className="flex items-center gap-1">
          <Bed className="h-3 w-3" />
          {totalSuites} suítes
        </Badge>
      </div>

      {/* Formulário */}
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Erros */}
        {formErrors.length > 0 && (
          <Card className="border-destructive">
            <CardContent className="pt-6">
              <div className="flex items-start gap-3 text-destructive">
                <AlertCircle className="h-5 w-5 mt-0.5 flex-shrink-0" />
                <div>
                  <h3 className="font-medium mb-2">Corrija os seguintes erros:</h3>
                  <ul className="list-disc list-inside space-y-1 text-sm">
                    {formErrors.map((error, index) => (
                      <li key={index}>{error}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Dados Básicos */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Building2 className="h-5 w-5" />
              Dados Básicos
            </CardTitle>
            <CardDescription>
              Informações principais da unidade
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="nome">Nome da Unidade *</Label>
              <Input
                id="nome"
                value={formData.nome}
                onChange={(e) => updateFormData('nome', e.target.value)}
                placeholder="Ex: Pousada Centro - Unidade 1"
                className="mt-1"
              />
            </div>
          </CardContent>
        </Card>

        {/* Endereço */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MapPin className="h-5 w-5" />
              Endereço
            </CardTitle>
            <CardDescription>
              Localização da unidade
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="md:col-span-2">
                <Label htmlFor="rua">Rua/Avenida *</Label>
                <Input
                  id="rua"
                  value={formData.rua}
                  onChange={(e) => updateFormData('rua', e.target.value)}
                  placeholder="Nome da rua"
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="numero">Número *</Label>
                <Input
                  id="numero"
                  value={formData.numero}
                  onChange={(e) => updateFormData('numero', e.target.value)}
                  placeholder="123"
                  className="mt-1"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="bairro">Bairro *</Label>
                <Input
                  id="bairro"
                  value={formData.bairro}
                  onChange={(e) => updateFormData('bairro', e.target.value)}
                  placeholder="Nome do bairro"
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="cidade">Cidade *</Label>
                <Input
                  id="cidade"
                  value={formData.cidade}
                  onChange={(e) => updateFormData('cidade', e.target.value)}
                  placeholder="Nome da cidade"
                  className="mt-1"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="estado">Estado *</Label>
                <select
                  id="estado"
                  value={formData.estado}
                  onChange={(e) => updateFormData('estado', e.target.value)}
                  className="w-full mt-1 px-3 py-2 border border-input bg-background rounded-md focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent"
                >
                  {estadosBrasil.map(estado => (
                    <option key={estado} value={estado}>{estado}</option>
                  ))}
                </select>
              </div>
              <div>
                <Label htmlFor="cep">CEP</Label>
                <Input
                  id="cep"
                  value={formData.cep}
                  onChange={(e) => updateFormData('cep', formatCEP(e.target.value))}
                  placeholder="12345-678"
                  className="mt-1"
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Configuração de Suítes */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <Bed className="h-5 w-5" />
                  Configuração de Suítes
                </CardTitle>
                <CardDescription>
                  Defina os tipos e quantidades de suítes
                </CardDescription>
              </div>
              <Button type="button" variant="outline" onClick={addSuiteType}>
                <Plus className="h-4 w-4 mr-2" />
                Adicionar Tipo
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {formData.suites.map((suite, index) => (
              <div key={index} className="flex items-end gap-4 p-4 border rounded-lg">
                <div className="flex-1">
                  <Label htmlFor={`suite-tipo-${index}`}>Tipo de Suíte</Label>
                  <select
                    id={`suite-tipo-${index}`}
                    value={suite.tipoSuite}
                    onChange={(e) => updateSuiteType(index, 'tipoSuite', e.target.value)}
                    className="w-full mt-1 px-3 py-2 border border-input bg-background rounded-md focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent"
                  >
                    {tiposSuite.map(tipo => (
                      <option key={tipo.id} value={tipo.id}>
                        {tipo.nome} - {tipo.descricao}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="w-24">
                  <Label htmlFor={`suite-qtd-${index}`}>Quantidade</Label>
                  <Input
                    id={`suite-qtd-${index}`}
                    type="number"
                    min="1"
                    max="999"
                    value={suite.quantidade}
                    onChange={(e) => updateSuiteType(index, 'quantidade', parseInt(e.target.value) || 1)}
                    className="mt-1"
                  />
                </div>
                {formData.suites.length > 1 && (
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => removeSuiteType(index)}
                    className="text-destructive hover:text-destructive"
                  >
                    <X className="h-4 w-4" />
                  </Button>
                )}
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Observações */}
        <Card>
          <CardHeader>
            <CardTitle>Observações</CardTitle>
            <CardDescription>
              Informações adicionais sobre a unidade (opcional)
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Textarea
              value={formData.observacoes}
              onChange={(e) => updateFormData('observacoes', e.target.value)}
              placeholder="Digite observações adicionais sobre a unidade..."
              rows={3}
            />
          </CardContent>
        </Card>

        {/* Botões */}
        <div className="flex gap-4">
          <Link href={`/clientes/${cliente.id}/unidades`}>
            <Button type="button" variant="outline">
              Cancelar
            </Button>
          </Link>
          <Button type="submit" disabled={saving}>
            {saving ? (
              <>
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                Salvando...
              </>
            ) : (
              <>
                <Save className="h-4 w-4 mr-2" />
                Salvar Unidade
              </>
            )}
          </Button>
        </div>
      </form>
    </div>
  )
}
