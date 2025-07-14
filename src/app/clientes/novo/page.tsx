'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { 
  gruposEmpresariais, 
  paises, 
  getEstadosPorPais, 
  getCidadesPorEstado,
  formatarCodigoPostal,
  validarCodigoPostal,
  getPlaceholderCodigoPostal,
  getLabelCodigoPostal
} from '../../../data'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../../components/ui/card'
import { Button } from '../../../components/ui/button'
import { Input } from '../../../components/ui/input'
import { Label } from '../../../components/ui/label'
import { Textarea } from '../../../components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../../components/ui/select'
import { Badge } from '../../../components/ui/badge'
import { 
  ArrowLeft, 
  Save, 
  Building2, 
  Phone, 
  Mail, 
  MapPin,
  FileText,
  AlertCircle,
  Hash,
  Users,
  Globe
} from 'lucide-react'

interface FormData {
  // Dados básicos do cliente
  nome: string
  cnpj: string
  telefone: string
  email: string
  grupoEmpresarialId?: string | 'independente'
  
  // Endereço internacional
  endereco: {
    paisId: string
    estadoId: string
    cidadeId: string
    logradouro: string
    numero: string
    complemento?: string
    bairro: string
    codigoPostal: string
  }
  
  // Opcional
  descricao?: string
}

interface FormErrors {
  nome?: string
  cnpj?: string
  telefone?: string
  email?: string
  'endereco.paisId'?: string
  'endereco.estadoId'?: string
  'endereco.cidadeId'?: string
  'endereco.logradouro'?: string
  'endereco.numero'?: string
  'endereco.bairro'?: string
  'endereco.codigoPostal'?: string
}

export default function NovoClientePage() {
  const router = useRouter()
  const [formData, setFormData] = useState<FormData>({
    nome: '',
    cnpj: '',
    telefone: '',
    email: '',
    grupoEmpresarialId: 'independente',
    endereco: {
      paisId: '',
      estadoId: '',
      cidadeId: '',
      logradouro: '',
      numero: '',
      complemento: '',
      bairro: '',
      codigoPostal: ''
    },
    descricao: ''
  })
  const [errors, setErrors] = useState<FormErrors>({})
  const [loading, setLoading] = useState(false)

  // Estados disponíveis baseados no país selecionado
  const [estadosDisponiveis, setEstadosDisponiveis] = useState<any[]>([])
  const [cidadesDisponiveis, setCidadesDisponiveis] = useState<any[]>([])

  // Atualizar estados quando país mudar
  useEffect(() => {
    if (formData.endereco.paisId) {
      const estados = getEstadosPorPais(formData.endereco.paisId)
      setEstadosDisponiveis(estados)
      
      // Limpar estado e cidade selecionados
      setFormData(prev => ({
        ...prev,
        endereco: {
          ...prev.endereco,
          estadoId: '',
          cidadeId: ''
        }
      }))
      setCidadesDisponiveis([])
    } else {
      setEstadosDisponiveis([])
      setCidadesDisponiveis([])
    }
  }, [formData.endereco.paisId])

  // Atualizar cidades quando estado mudar
  useEffect(() => {
    if (formData.endereco.estadoId) {
      const cidades = getCidadesPorEstado(formData.endereco.estadoId)
      setCidadesDisponiveis(cidades)
      
      // Limpar cidade selecionada
      setFormData(prev => ({
        ...prev,
        endereco: {
          ...prev.endereco,
          cidadeId: ''
        }
      }))
    } else {
      setCidadesDisponiveis([])
    }
  }, [formData.endereco.estadoId])

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {}

    // Validações básicas
    if (!formData.nome.trim()) {
      newErrors.nome = 'Nome é obrigatório'
    }

    if (!formData.cnpj.trim()) {
      newErrors.cnpj = 'CNPJ é obrigatório'
    } else if (formData.endereco.paisId === 'brasil' && !/^\d{2}\.\d{3}\.\d{3}\/\d{4}-\d{2}$/.test(formData.cnpj)) {
      newErrors.cnpj = 'CNPJ deve ter o formato XX.XXX.XXX/XXXX-XX'
    }

    if (!formData.telefone.trim()) {
      newErrors.telefone = 'Telefone é obrigatório'
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email é obrigatório'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Email deve ter um formato válido'
    }

    // Validações de endereço
    if (!formData.endereco.paisId) {
      newErrors['endereco.paisId'] = 'País é obrigatório'
    }

    if (!formData.endereco.estadoId) {
      newErrors['endereco.estadoId'] = 'Estado/Província é obrigatório'
    }

    if (!formData.endereco.cidadeId) {
      newErrors['endereco.cidadeId'] = 'Cidade é obrigatória'
    }

    if (!formData.endereco.logradouro.trim()) {
      newErrors['endereco.logradouro'] = 'Logradouro é obrigatório'
    }

    if (!formData.endereco.numero.trim()) {
      newErrors['endereco.numero'] = 'Número é obrigatório'
    }

    if (!formData.endereco.bairro.trim()) {
      newErrors['endereco.bairro'] = 'Bairro é obrigatório'
    }

    if (!formData.endereco.codigoPostal.trim()) {
      newErrors['endereco.codigoPostal'] = `${getLabelCodigoPostal(formData.endereco.paisId)} é obrigatório`
    } else if (formData.endereco.paisId && !validarCodigoPostal(formData.endereco.codigoPostal, formData.endereco.paisId)) {
      newErrors['endereco.codigoPostal'] = `${getLabelCodigoPostal(formData.endereco.paisId)} deve ter o formato ${getPlaceholderCodigoPostal(formData.endereco.paisId)}`
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!validateForm()) {
      return
    }

    setLoading(true)

    try {
      // Preparar dados para envio (converter 'independente' para undefined)
      const dataToSend = {
        ...formData,
        grupoEmpresarialId: formData.grupoEmpresarialId === 'independente' ? undefined : formData.grupoEmpresarialId
      }
      
      // Simular requisição para API
      await new Promise(resolve => setTimeout(resolve, 1500))
      
      console.log('Cliente criado:', dataToSend)
      
      // Redirecionar para lista de clientes
      router.push('/clientes')
    } catch (error) {
      console.error('Erro ao criar cliente:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleInputChange = (field: string, value: string) => {
    if (field.startsWith('endereco.')) {
      const enderecoField = field.replace('endereco.', '') as keyof FormData['endereco']
      
      // Formatação especial para código postal
      if (enderecoField === 'codigoPostal' && formData.endereco.paisId) {
        value = formatarCodigoPostal(value, formData.endereco.paisId)
      }
      
      setFormData(prev => ({
        ...prev,
        endereco: {
          ...prev.endereco,
          [enderecoField]: value
        }
      }))
    } else {
      setFormData(prev => ({
        ...prev,
        [field]: value
      }))
    }
    
    // Limpar erro do campo ao digitar
    if (errors[field as keyof FormErrors]) {
      setErrors(prev => ({
        ...prev,
        [field]: undefined
      }))
    }
  }

  const formatCNPJ = (value: string) => {
    const numbers = value.replace(/\D/g, '')
    if (numbers.length <= 14) {
      return numbers.replace(/^(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})$/, '$1.$2.$3/$4-$5')
    }
    return value
  }

  const formatPhone = (value: string) => {
    const numbers = value.replace(/\D/g, '')
    if (numbers.length === 11) {
      return numbers.replace(/^(\d{2})(\d{5})(\d{4})$/, '($1) $2-$3')
    } else if (numbers.length === 10) {
      return numbers.replace(/^(\d{2})(\d{4})(\d{4})$/, '($1) $2-$3')
    }
    return value
  }

  // Obter informações de localização selecionada
  const paisSelecionado = paises.find(p => p.id === formData.endereco.paisId)
  const estadoSelecionado = estadosDisponiveis.find(e => e.id === formData.endereco.estadoId)
  const cidadeSelecionada = cidadesDisponiveis.find(c => c.id === formData.endereco.cidadeId)

  return (
    <div className="p-6 max-w-5xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link href="/clientes">
          <Button variant="ghost" size="sm">
            <ArrowLeft className="h-4 w-4" />
          </Button>
        </Link>
        
        <div>
          <h1 className="text-3xl font-bold text-foreground">Novo Cliente</h1>
          <p className="text-muted-foreground">
            Cadastre um novo cliente no sistema
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Informações Básicas */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Building2 className="h-5 w-5" />
              <CardTitle>Informações Básicas</CardTitle>
            </div>
            <CardDescription>
              Dados principais do cliente
            </CardDescription>
          </CardHeader>
          
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="nome">Nome / Razão Social *</Label>
                <Input
                  id="nome"
                  value={formData.nome}
                  onChange={(e) => handleInputChange('nome', e.target.value)}
                  placeholder="Ex: Getan Veracruz Ltda"
                  className={errors.nome ? 'border-destructive' : ''}
                />
                {errors.nome && (
                  <div className="flex items-center gap-1 text-sm text-destructive">
                    <AlertCircle className="h-4 w-4" />
                    {errors.nome}
                  </div>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="cnpj">CNPJ *</Label>
                <Input
                  id="cnpj"
                  value={formData.cnpj}
                  onChange={(e) => {
                    const formatted = formatCNPJ(e.target.value)
                    handleInputChange('cnpj', formatted)
                  }}
                  placeholder="XX.XXX.XXX/XXXX-XX"
                  className={errors.cnpj ? 'border-destructive' : ''}
                  maxLength={18}
                />
                {errors.cnpj && (
                  <div className="flex items-center gap-1 text-sm text-destructive">
                    <AlertCircle className="h-4 w-4" />
                    {errors.cnpj}
                  </div>
                )}
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="grupo">Grupo Empresarial (Opcional)</Label>
              <Select 
                value={formData.grupoEmpresarialId} 
                onValueChange={(value) => handleInputChange('grupoEmpresarialId', value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Selecione um grupo empresarial..." />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="independente">Cliente Independente</SelectItem>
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
              {formData.grupoEmpresarialId && formData.grupoEmpresarialId !== 'independente' && (
                <div className="flex items-center gap-2">
                  <Badge variant="outline">
                    <Users className="h-3 w-3 mr-1" />
                    {gruposEmpresariais.find(g => g.id === formData.grupoEmpresarialId)?.nome}
                  </Badge>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Contato */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Phone className="h-5 w-5" />
              <CardTitle>Informações de Contato</CardTitle>
            </div>
            <CardDescription>
              Dados para comunicação com o cliente
            </CardDescription>
          </CardHeader>
          
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="telefone">Telefone *</Label>
                <Input
                  id="telefone"
                  value={formData.telefone}
                  onChange={(e) => {
                    const formatted = formatPhone(e.target.value)
                    handleInputChange('telefone', formatted)
                  }}
                  placeholder="(XX) XXXXX-XXXX"
                  className={errors.telefone ? 'border-destructive' : ''}
                />
                {errors.telefone && (
                  <div className="flex items-center gap-1 text-sm text-destructive">
                    <AlertCircle className="h-4 w-4" />
                    {errors.telefone}
                  </div>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email *</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  placeholder="contato@exemplo.com"
                  className={errors.email ? 'border-destructive' : ''}
                />
                {errors.email && (
                  <div className="flex items-center gap-1 text-sm text-destructive">
                    <AlertCircle className="h-4 w-4" />
                    {errors.email}
                  </div>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Endereço Internacional */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <MapPin className="h-5 w-5" />
              <CardTitle>Endereço</CardTitle>
            </div>
            <CardDescription>
              Localização principal do cliente
            </CardDescription>
          </CardHeader>
          
          <CardContent className="space-y-4">
            {/* País, Estado e Cidade */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="pais">País *</Label>
                <Select 
                  value={formData.endereco.paisId} 
                  onValueChange={(value) => handleInputChange('endereco.paisId', value)}
                >
                  <SelectTrigger className={errors['endereco.paisId'] ? 'border-destructive' : ''}>
                    <SelectValue placeholder="Selecione o país..." />
                  </SelectTrigger>
                  <SelectContent>
                    {paises.map(pais => (
                      <SelectItem key={pais.id} value={pais.id}>
                        <div className="flex items-center gap-2">
                          <Globe className="h-4 w-4" />
                          {pais.nome}
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors['endereco.paisId'] && (
                  <div className="flex items-center gap-1 text-sm text-destructive">
                    <AlertCircle className="h-4 w-4" />
                    {errors['endereco.paisId']}
                  </div>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="estado">Estado/Província *</Label>
                <Select 
                  value={formData.endereco.estadoId} 
                  onValueChange={(value) => handleInputChange('endereco.estadoId', value)}
                  disabled={!formData.endereco.paisId}
                >
                  <SelectTrigger className={errors['endereco.estadoId'] ? 'border-destructive' : ''}>
                    <SelectValue placeholder={
                      formData.endereco.paisId 
                        ? "Selecione o estado..." 
                        : "Primeiro selecione o país"
                    } />
                  </SelectTrigger>
                  <SelectContent>
                    {estadosDisponiveis.map(estado => (
                      <SelectItem key={estado.id} value={estado.id}>
                        {estado.nome} ({estado.sigla})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors['endereco.estadoId'] && (
                  <div className="flex items-center gap-1 text-sm text-destructive">
                    <AlertCircle className="h-4 w-4" />
                    {errors['endereco.estadoId']}
                  </div>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="cidade">Cidade *</Label>
                <Select 
                  value={formData.endereco.cidadeId} 
                  onValueChange={(value) => handleInputChange('endereco.cidadeId', value)}
                  disabled={!formData.endereco.estadoId}
                >
                  <SelectTrigger className={errors['endereco.cidadeId'] ? 'border-destructive' : ''}>
                    <SelectValue placeholder={
                      formData.endereco.estadoId 
                        ? "Selecione a cidade..." 
                        : "Primeiro selecione o estado"
                    } />
                  </SelectTrigger>
                  <SelectContent>
                    {cidadesDisponiveis.map(cidade => (
                      <SelectItem key={cidade.id} value={cidade.id}>
                        {cidade.nome}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors['endereco.cidadeId'] && (
                  <div className="flex items-center gap-1 text-sm text-destructive">
                    <AlertCircle className="h-4 w-4" />
                    {errors['endereco.cidadeId']}
                  </div>
                )}
              </div>
            </div>

            {/* Localização selecionada */}
            {paisSelecionado && estadoSelecionado && cidadeSelecionada && (
              <div className="flex items-center gap-2 p-3 bg-muted rounded-lg">
                <MapPin className="h-4 w-4 text-muted-foreground" />
                <Badge variant="outline">
                  {cidadeSelecionada.nome}, {estadoSelecionado.nome}, {paisSelecionado.nome}
                </Badge>
              </div>
            )}

            {/* Logradouro e Número */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="md:col-span-2 space-y-2">
                <Label htmlFor="logradouro">Logradouro *</Label>
                <Input
                  id="logradouro"
                  value={formData.endereco.logradouro}
                  onChange={(e) => handleInputChange('endereco.logradouro', e.target.value)}
                  placeholder="Ex: Rua das Flores, Avenida Brasil"
                  className={errors['endereco.logradouro'] ? 'border-destructive' : ''}
                />
                {errors['endereco.logradouro'] && (
                  <div className="flex items-center gap-1 text-sm text-destructive">
                    <AlertCircle className="h-4 w-4" />
                    {errors['endereco.logradouro']}
                  </div>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="numero">Número *</Label>
                <Input
                  id="numero"
                  value={formData.endereco.numero}
                  onChange={(e) => handleInputChange('endereco.numero', e.target.value)}
                  placeholder="Ex: 123, S/N"
                  className={errors['endereco.numero'] ? 'border-destructive' : ''}
                />
                {errors['endereco.numero'] && (
                  <div className="flex items-center gap-1 text-sm text-destructive">
                    <AlertCircle className="h-4 w-4" />
                    {errors['endereco.numero']}
                  </div>
                )}
              </div>
            </div>

            {/* Complemento e Bairro */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="complemento">Complemento</Label>
                <Input
                  id="complemento"
                  value={formData.endereco.complemento}
                  onChange={(e) => handleInputChange('endereco.complemento', e.target.value)}
                  placeholder="Ex: Sala 10, Andar 2"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="bairro">Bairro *</Label>
                <Input
                  id="bairro"
                  value={formData.endereco.bairro}
                  onChange={(e) => handleInputChange('endereco.bairro', e.target.value)}
                  placeholder="Ex: Centro, Jardim América"
                  className={errors['endereco.bairro'] ? 'border-destructive' : ''}
                />
                {errors['endereco.bairro'] && (
                  <div className="flex items-center gap-1 text-sm text-destructive">
                    <AlertCircle className="h-4 w-4" />
                    {errors['endereco.bairro']}
                  </div>
                )}
              </div>
            </div>

            {/* Código Postal */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="codigoPostal">
                  {formData.endereco.paisId ? getLabelCodigoPostal(formData.endereco.paisId) : 'Código Postal'} *
                </Label>
                <Input
                  id="codigoPostal"
                  value={formData.endereco.codigoPostal}
                  onChange={(e) => handleInputChange('endereco.codigoPostal', e.target.value)}
                  placeholder={
                    formData.endereco.paisId 
                      ? getPlaceholderCodigoPostal(formData.endereco.paisId)
                      : 'Código postal'
                  }
                  className={errors['endereco.codigoPostal'] ? 'border-destructive' : ''}
                />
                {errors['endereco.codigoPostal'] && (
                  <div className="flex items-center gap-1 text-sm text-destructive">
                    <AlertCircle className="h-4 w-4" />
                    {errors['endereco.codigoPostal']}
                  </div>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Descrição */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <FileText className="h-5 w-5" />
              <CardTitle>Informações Adicionais</CardTitle>
            </div>
            <CardDescription>
              Descrição e observações sobre o cliente (opcional)
            </CardDescription>
          </CardHeader>
          
          <CardContent>
            <div className="space-y-2">
              <Label htmlFor="descricao">Descrição</Label>
              <Textarea
                id="descricao"
                value={formData.descricao}
                onChange={(e) => handleInputChange('descricao', e.target.value)}
                placeholder="Informações adicionais sobre o cliente..."
                rows={4}
              />
            </div>
          </CardContent>
        </Card>

        {/* Actions */}
        <div className="flex gap-4 justify-end">
          <Link href="/clientes">
            <Button variant="outline" type="button">
              Cancelar
            </Button>
          </Link>
          
          <Button type="submit" disabled={loading}>
            {loading ? (
              <>
                <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin mr-2" />
                Salvando...
              </>
            ) : (
              <>
                <Save className="h-4 w-4 mr-2" />
                Salvar Cliente
              </>
            )}
          </Button>
        </div>
      </form>
    </div>
  )
}