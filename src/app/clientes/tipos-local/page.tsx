'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { tiposLocal } from '@/data'
import { TipoLocal } from '@/types'
import { useAuth, ProtectedRoute } from '@/components/auth/auth-system'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import { 
  Dialog, 
  DialogContent, 
  DialogDescription, 
  DialogFooter, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger 
} from '@/components/ui/dialog'
import { Label } from '@/components/ui/label'
import { 
  ArrowLeft, 
  Plus, 
  Search, 
  MapPin,
  Building,
  Home,
  Utensils,
  Edit,
  Trash2,
  AlertCircle,
  CheckCircle,
  Clock,
  Settings
} from 'lucide-react'

// Ícones para tipos de local
const iconesPorTipo: Record<string, any> = {
  'Suite': Home,
  'Recepção': Building,
  'Lavanderia': Building,
  'Cozinha': Utensils,
  'default': MapPin
}

export default function TiposLocalPage() {
  return (
    <ProtectedRoute requiredRole="gerente_suporte">
      <TiposLocalContent />
    </ProtectedRoute>
  )
}

function TiposLocalContent() {
  const { isGerente } = useAuth()
  const [tiposData, setTiposData] = useState<TipoLocal[]>(tiposLocal)
  const [searchTerm, setSearchTerm] = useState('')
  const [dialogAberto, setDialogAberto] = useState(false)
  const [tipoEditando, setTipoEditando] = useState<TipoLocal | null>(null)
  const [loading, setLoading] = useState(false)
  
  // Estados do formulário
  const [formData, setFormData] = useState({
    nome: '',
    descricao: ''
  })
  const [formErrors, setFormErrors] = useState<{ [key: string]: string }>({})

  // Filtrar tipos baseado na busca
  const tiposFiltrados = tiposData.filter(tipo => 
    tipo.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
    tipo.descricao.toLowerCase().includes(searchTerm.toLowerCase())
  )

  // Estatísticas
  const estatisticas = {
    total: tiposData.length,
    ativos: tiposData.filter(t => t.ativo).length,
    predefinidos: tiposData.filter(t => ['Suite', 'Recepção', 'Lavanderia', 'Cozinha'].includes(t.nome)).length,
    personalizados: tiposData.filter(t => !['Suite', 'Recepção', 'Lavanderia', 'Cozinha'].includes(t.nome)).length
  }

  // Limpar formulário
  const limparFormulario = () => {
    setFormData({ nome: '', descricao: '' })
    setFormErrors({})
    setTipoEditando(null)
  }

  // Abrir modal para criação
  const abrirModalCriacao = () => {
    limparFormulario()
    setDialogAberto(true)
  }

  // Abrir modal para edição
  const abrirModalEdicao = (tipo: TipoLocal) => {
    setFormData({
      nome: tipo.nome,
      descricao: tipo.descricao
    })
    setTipoEditando(tipo)
    setFormErrors({})
    setDialogAberto(true)
  }

  // Validar formulário
  const validarFormulario = (): boolean => {
    const errors: { [key: string]: string } = {}

    if (!formData.nome.trim()) {
      errors.nome = 'Nome é obrigatório'
    } else if (formData.nome.trim().length < 2) {
      errors.nome = 'Nome deve ter pelo menos 2 caracteres'
    } else {
      // Verificar se nome já existe (ignoring current when editing)
      const nomeExiste = tiposData.some(t => 
        t.nome.toLowerCase() === formData.nome.trim().toLowerCase() && 
        t.ativo &&
        (!tipoEditando || t.id !== tipoEditando.id)
      )
      if (nomeExiste) {
        errors.nome = 'Já existe um tipo de local com este nome'
      }
    }

    if (!formData.descricao.trim()) {
      errors.descricao = 'Descrição é obrigatória'
    } else if (formData.descricao.trim().length < 5) {
      errors.descricao = 'Descrição deve ter pelo menos 5 caracteres'
    }

    setFormErrors(errors)
    return Object.keys(errors).length === 0
  }

  // Salvar tipo (criar ou editar)
  const salvarTipo = async () => {
    if (!validarFormulario()) return

    setLoading(true)
    
    try {
      // Simular chamada de API
      await new Promise(resolve => setTimeout(resolve, 500))
      
      if (tipoEditando) {
        // Editar tipo existente
        const indice = tiposData.findIndex(t => t.id === tipoEditando.id)
        if (indice !== -1) {
          const tipoAtualizado = {
            ...tipoEditando,
            nome: formData.nome.trim(),
            descricao: formData.descricao.trim(),
            updatedAt: new Date().toISOString()
          }
          
          const novosTipos = [...tiposData]
          novosTipos[indice] = tipoAtualizado
          setTiposData(novosTipos)
        }
      } else {
        // Criar novo tipo
        const novoTipo: TipoLocal = {
          id: `tipo-local-${String(tiposData.length + 1).padStart(3, '0')}`,
          nome: formData.nome.trim(),
          descricao: formData.descricao.trim(),
          ativo: true,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        }
        
        setTiposData([...tiposData, novoTipo])
      }
      
      setDialogAberto(false)
      limparFormulario()
      
    } catch (error) {
      console.error('Erro ao salvar tipo:', error)
    } finally {
      setLoading(false)
    }
  }

  // Desativar tipo
  const desativarTipo = async (tipo: TipoLocal) => {
    // Verificar se é tipo pré-definido
    if (['Suite', 'Recepção', 'Lavanderia', 'Cozinha'].includes(tipo.nome)) {
      alert('Não é possível desativar tipos de local pré-definidos')
      return
    }

    const confirmacao = confirm(`Tem certeza que deseja desativar o tipo "${tipo.nome}"?`)
    if (!confirmacao) return

    setLoading(true)
    
    try {
      // Simular chamada de API
      await new Promise(resolve => setTimeout(resolve, 300))
      
      const indice = tiposData.findIndex(t => t.id === tipo.id)
      if (indice !== -1) {
        const novosTipos = [...tiposData]
        novosTipos[indice] = {
          ...tipo,
          ativo: false,
          updatedAt: new Date().toISOString()
        }
        setTiposData(novosTipos)
      }
      
    } catch (error) {
      console.error('Erro ao desativar tipo:', error)
    } finally {
      setLoading(false)
    }
  }

  // Reativar tipo
  const reativarTipo = async (tipo: TipoLocal) => {
    setLoading(true)
    
    try {
      // Simular chamada de API
      await new Promise(resolve => setTimeout(resolve, 300))
      
      const indice = tiposData.findIndex(t => t.id === tipo.id)
      if (indice !== -1) {
        const novosTipos = [...tiposData]
        novosTipos[indice] = {
          ...tipo,
          ativo: true,
          updatedAt: new Date().toISOString()
        }
        setTiposData(novosTipos)
      }
      
    } catch (error) {
      console.error('Erro ao reativar tipo:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href="/clientes/locais">
            <Button variant="ghost" size="sm">
              <ArrowLeft className="h-4 w-4" />
            </Button>
          </Link>
          
          <div>
            <h1 className="text-3xl font-bold text-foreground flex items-center gap-2">
              <Settings className="h-8 w-8" />
              Tipos de Local
            </h1>
            <p className="text-muted-foreground">
              Configure os tipos de locais disponíveis no sistema
            </p>
          </div>
        </div>

        {isGerente && (
          <Button onClick={abrirModalCriacao}>
            <Plus className="h-4 w-4 mr-2" />
            Novo Tipo
          </Button>
        )}
      </div>

      {/* Estatísticas */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total</p>
                <p className="text-2xl font-bold">{estatisticas.total}</p>
              </div>
              <MapPin className="h-8 w-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Ativos</p>
                <p className="text-2xl font-bold text-green-600">{estatisticas.ativos}</p>
              </div>
              <CheckCircle className="h-8 w-8 text-green-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Pré-definidos</p>
                <p className="text-2xl font-bold text-purple-600">{estatisticas.predefinidos}</p>
              </div>
              <Settings className="h-8 w-8 text-purple-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Personalizados</p>
                <p className="text-2xl font-bold text-orange-600">{estatisticas.personalizados}</p>
              </div>
              <Building className="h-8 w-8 text-orange-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Busca */}
      <Card>
        <CardContent className="p-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              placeholder="Buscar tipos por nome ou descrição..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </CardContent>
      </Card>

      {/* Lista de Tipos */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {tiposFiltrados.map(tipo => {
          const IconeComponente = iconesPorTipo[tipo.nome] || iconesPorTipo.default
          const ehPredefinido = ['Suite', 'Recepção', 'Lavanderia', 'Cozinha'].includes(tipo.nome)
          
          return (
            <Card key={tipo.id} className="hover:shadow-md transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <IconeComponente className="h-8 w-8 text-primary" />
                    <div>
                      <CardTitle className="text-lg">{tipo.nome}</CardTitle>
                      <div className="flex gap-2 mt-1">
                        <Badge variant={tipo.ativo ? 'default' : 'secondary'}>
                          {tipo.ativo ? 'Ativo' : 'Inativo'}
                        </Badge>
                        {ehPredefinido && (
                          <Badge variant="outline">
                            Pré-definido
                          </Badge>
                        )}
                      </div>
                    </div>
                  </div>
                  
                  {isGerente && (
                    <div className="flex gap-1">
                      <Button 
                        variant="ghost" 
                        size="sm"
                        onClick={() => abrirModalEdicao(tipo)}
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                      
                      {!ehPredefinido && (
                        <Button 
                          variant="ghost" 
                          size="sm"
                          onClick={() => tipo.ativo ? desativarTipo(tipo) : reativarTipo(tipo)}
                          className={tipo.ativo ? "text-destructive hover:text-destructive" : "text-green-600 hover:text-green-600"}
                        >
                          {tipo.ativo ? <Trash2 className="h-4 w-4" /> : <CheckCircle className="h-4 w-4" />}
                        </Button>
                      )}
                    </div>
                  )}
                </div>
              </CardHeader>
              
              <CardContent>
                <p className="text-muted-foreground mb-3">{tipo.descricao}</p>
                
                <div className="text-xs text-muted-foreground space-y-1">
                  <div className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    <span>Criado em {new Date(tipo.createdAt).toLocaleDateString('pt-BR')}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    <span>Atualizado em {new Date(tipo.updatedAt).toLocaleDateString('pt-BR')}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Estado vazio */}
      {tiposFiltrados.length === 0 && (
        <Card>
          <CardContent className="pt-6">
            <div className="text-center py-8">
              <MapPin className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-medium mb-2">
                {searchTerm ? "Nenhum tipo encontrado" : "Nenhum tipo cadastrado"}
              </h3>
              <p className="text-muted-foreground mb-4">
                {searchTerm 
                  ? "Tente ajustar o termo de busca."
                  : "Comece criando seu primeiro tipo de local personalizado."
                }
              </p>
              
              {isGerente && !searchTerm && (
                <Button onClick={abrirModalCriacao}>
                  <Plus className="h-4 w-4 mr-2" />
                  Criar Primeiro Tipo
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Dialog de Criação/Edição */}
      <Dialog open={dialogAberto} onOpenChange={setDialogAberto}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>
              {tipoEditando ? 'Editar Tipo de Local' : 'Novo Tipo de Local'}
            </DialogTitle>
            <DialogDescription>
              {tipoEditando 
                ? 'Modifique as informações do tipo de local.' 
                : 'Configure um novo tipo de local para o sistema.'
              }
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4 py-4">
            {/* Nome */}
            <div className="space-y-2">
              <Label htmlFor="nome">Nome *</Label>
              <Input
                id="nome"
                value={formData.nome}
                onChange={(e) => setFormData(prev => ({ ...prev, nome: e.target.value }))}
                placeholder="Ex: Área de Lazer"
                className={formErrors.nome ? 'border-red-500' : ''}
              />
              {formErrors.nome && (
                <p className="text-sm text-red-500 flex items-center gap-1">
                  <AlertCircle className="h-4 w-4" />
                  {formErrors.nome}
                </p>
              )}
            </div>
            
            {/* Descrição */}
            <div className="space-y-2">
              <Label htmlFor="descricao">Descrição *</Label>
              <Textarea
                id="descricao"
                value={formData.descricao}
                onChange={(e) => setFormData(prev => ({ ...prev, descricao: e.target.value }))}
                placeholder="Descreva a finalidade ou características deste tipo de local..."
                rows={3}
                className={formErrors.descricao ? 'border-red-500' : ''}
              />
              {formErrors.descricao && (
                <p className="text-sm text-red-500 flex items-center gap-1">
                  <AlertCircle className="h-4 w-4" />
                  {formErrors.descricao}
                </p>
              )}
            </div>
            
            {/* Aviso para tipos pré-definidos */}
            {tipoEditando && ['Suite', 'Recepção', 'Lavanderia', 'Cozinha'].includes(tipoEditando.nome) && (
              <div className="p-3 bg-yellow-50 border border-yellow-200 rounded-md">
                <div className="flex items-start gap-2">
                  <AlertCircle className="h-4 w-4 text-yellow-600 mt-0.5" />
                  <div className="text-sm">
                    <p className="font-medium text-yellow-800">Tipo Pré-definido</p>
                    <p className="text-yellow-700 mt-1">
                      Este é um tipo pré-definido do sistema. Você pode editar a descrição, 
                      mas não pode alterar o nome ou desativar.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
          
          <DialogFooter>
            <Button 
              variant="outline" 
              onClick={() => setDialogAberto(false)}
              disabled={loading}
            >
              Cancelar
            </Button>
            <Button 
              onClick={salvarTipo}
              disabled={loading}
            >
              {loading ? 'Salvando...' : (tipoEditando ? 'Salvar Alterações' : 'Criar Tipo')}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
