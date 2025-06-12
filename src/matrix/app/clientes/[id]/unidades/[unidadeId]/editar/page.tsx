'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useParams, useRouter } from 'next/navigation'
import { Cliente, Unidade } from '../../../../../../../types'
import { useRealData } from '../../../../../../../hooks/useRealData'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../../../../../../components/ui/card'
import { Button } from '../../../../../../../components/ui/button'
import { Input } from '../../../../../../../components/ui/input'
import { Label } from '../../../../../../../components/ui/label'
import { Textarea } from '../../../../../../../components/ui/textarea'
import { Badge } from '../../../../../../../components/ui/badge'
import { 
  ArrowLeft,
  Building2, 
  MapPin,
  Save,
  AlertCircle,
  CheckCircle,
  Loader2,
  Bed,
  Trash2,
  Edit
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
}

const estadosBrasil = [
  'AC', 'AL', 'AP', 'AM', 'BA', 'CE', 'DF', 'ES', 'GO', 'MA',
  'MT', 'MS', 'MG', 'PA', 'PB', 'PR', 'PE', 'PI', 'RJ', 'RN',
  'RS', 'RO', 'RR', 'SC', 'SP', 'SE', 'TO'
]

export default function EditarUnidadePage() {
  const params = useParams()
  const router = useRouter()
  const { clientes, loading, error } = useRealData()
  const [cliente, setCliente] = useState<Cliente | null>(null)
  const [unidade, setUnidade] = useState<Unidade | null>(null)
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
    observacoes: ''
  })

  useEffect(() => {
    if (clientes.length > 0 && params.id && params.unidadeId) {
      const clienteEncontrado = clientes.find(c => c.id === params.id)
      if (clienteEncontrado) {
        setCliente(clienteEncontrado)
        const unidadeEncontrada = clienteEncontrado.unidades.find(u => u.id === params.unidadeId)
        if (unidadeEncontrada) {
          setUnidade(unidadeEncontrada)
          // Pré-popular o formulário com dados existentes
          setFormData({
            nome: unidadeEncontrada.nome,
            rua: unidadeEncontrada.endereco.rua,
            numero: unidadeEncontrada.endereco.numero,
            bairro: unidadeEncontrada.endereco.bairro,
            cidade: unidadeEncontrada.endereco.cidade,
            estado: unidadeEncontrada.endereco.estado,
            cep: unidadeEncontrada.endereco.cep === '00000-000' ? '' : unidadeEncontrada.endereco.cep,
            observacoes: ''
          })
        } else {
          setTimeout(() => router.push(`/clientes/${params.id}/unidades`), 2000)
        }
      } else {
        setTimeout(() => router.push('/clientes'), 2000)
      }
    }
  }, [clientes, params.id, params.unidadeId, router])

  const updateFormData = (field: keyof FormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
    setFormErrors([])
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
    
    // Validar CEP se fornecido
    if (formData.cep && !/^\d{5}-?\d{3}$/.test(formData.cep.replace('-', ''))) {
      errors.push('CEP deve ter o formato 12345-678')
    }

    setFormErrors(errors)
    return errors.length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!validateForm() || !cliente || !unidade) return

    setSaving(true)
    
    try {
      // Simular salvamento (aqui você faria a chamada real para a API)
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      setSaved(true)
      
      // Redirecionar após sucesso
      setTimeout(() => {
        router.push(`/clientes/${cliente.id}/unidades/${unidade.id}`)
      }, 1500)
      
    } catch (err) {
      setFormErrors(['Erro ao salvar alterações. Tente novamente.'])
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async () => {
    if (!confirm('Tem certeza que deseja excluir esta unidade? Esta ação não pode ser desfeita.')) {
      return
    }

    // Simular exclusão
    setSaving(true)
    
    try {
      await new Promise(resolve => setTimeout(resolve, 1500))
      router.push(`/clientes/${cliente?.id}/unidades`)
    } catch (err) {
      setFormErrors(['Erro ao excluir unidade. Tente novamente.'])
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

  if (error || !cliente || !unidade) {
    return (
      <div className="p-6">
        <Card className="border-destructive">
          <CardContent className="pt-6">
            <div className="flex items-center gap-3 text-destructive mb-4">
              <AlertCircle className="h-5 w-5" />
              <div>
                <h3 className="font-medium">
                  {error ? 'Erro ao carregar dados' : 'Unidade não encontrada'}
                </h3>
                <p className="text-sm text-muted-foreground mt-1">
                  {error || 'A unidade solicitada não existe ou não pôde ser carregada.'}
                </p>
              </div>
            </div>
            <div className="flex gap-2">
              <Link href={`/clientes/${params.id}/unidades`}>
                <Button variant="outline">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Voltar para Unidades
                </Button>
              </Link>
              {error && (
                <Button onClick={() => window.location.reload()}>
                  Tentar Novamente
                </Button>
              )}
            </div>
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
                <h3 className="text-lg font-medium">Unidade atualizada com sucesso!</h3>
                <p className="text-sm text-muted-foreground mt-1">
                  As alterações na unidade {unidade.nome} foram salvas.
                </p>
              </div>
            </div>
            <p className="text-sm text-muted-foreground">
              Redirecionando para os detalhes da unidade...
            </p>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link href={`/clientes/${cliente.id}/unidades/${unidade.id}`}>
          <Button variant="ghost" size="sm">
            <ArrowLeft className="h-4 w-4" />
          </Button>
        </Link>
        
        <div className="flex-1">
          <h1 className="text-3xl font-bold text-foreground">
            Editar Unidade
          </h1>
          <p className="text-muted-foreground">
            Modificar dados da unidade {unidade.nome} • {cliente.nome}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Badge variant="outline" className="flex items-center gap-1">
            <Bed className="h-3 w-3" />
            {unidade.suites.length} suítes
          </Badge>
          <Button 
            variant="outline" 
            onClick={handleDelete}
            disabled={saving}
            className="text-red-600 hover:text-red-700 border-red-200 hover:border-red-300"
          >
            <Trash2 className="h-4 w-4 mr-2" />
            Excluir
          </Button>
        </div>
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

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Formulário Principal */}
          <div className="lg:col-span-2 space-y-6">
            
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

          </div>

          {/* Sidebar - Informações Atuais */}
          <div className="space-y-6">
            
            {/* Informações da Unidade */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Informações Atuais</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Nome Atual</p>
                  <p className="font-medium">{unidade.nome}</p>
                </div>
                
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Endereço Atual</p>
                  <div className="text-sm space-y-1">
                    <p>{unidade.endereco.rua}, {unidade.endereco.numero}</p>
                    <p>{unidade.endereco.bairro}</p>
                    <p>{unidade.endereco.cidade} - {unidade.endereco.estado}</p>
                    {unidade.endereco.cep !== '00000-000' && (
                      <p>CEP: {unidade.endereco.cep}</p>
                    )}
                  </div>
                </div>

                <div className="pt-2 border-t">
                  <div className="grid grid-cols-2 gap-4 text-center">
                    <div>
                      <p className="text-lg font-bold text-blue-500">{unidade.suites.length}</p>
                      <p className="text-xs text-muted-foreground">Suítes</p>
                    </div>
                    <div>
                      <p className="text-lg font-bold text-green-500">
                        {new Set(unidade.suites.map(s => s.tipoSuite.nome)).size}
                      </p>
                      <p className="text-xs text-muted-foreground">Tipos</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Ações Rápidas */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Ações Rápidas</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Link href={`/clientes/${cliente.id}/unidades/${unidade.id}`}>
                  <Button variant="ghost" size="sm" className="w-full justify-start">
                    <Building2 className="h-4 w-4 mr-2" />
                    Ver Detalhes
                  </Button>
                </Link>
                <Link href={`/clientes/${cliente.id}/unidades/${unidade.id}/suites`}>
                  <Button variant="ghost" size="sm" className="w-full justify-start">
                    <Bed className="h-4 w-4 mr-2" />
                    Gerenciar Suítes
                  </Button>
                </Link>
              </CardContent>
            </Card>

          </div>
        </div>

        {/* Botões */}
        <div className="flex gap-4">
          <Link href={`/clientes/${cliente.id}/unidades/${unidade.id}`}>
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
                Salvar Alterações
              </>
            )}
          </Button>
        </div>
      </form>
    </div>
  )
}
