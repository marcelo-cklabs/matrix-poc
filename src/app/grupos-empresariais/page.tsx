'use client'

import { useState, useMemo } from 'react'
import Link from 'next/link'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Label } from '@/components/ui/label'
import { 
  Users, 
  Plus, 
  Search, 
  Building2, 
  Edit2, 
  Trash2, 
  MoreVertical,
  MapPin,
  Calendar,
  FileText
} from 'lucide-react'
import { useAuth, ProtectedRoute } from '@/components/auth/auth-system'
import { GrupoEmpresarial, Cliente } from '@/types'
import { gruposEmpresariais, clientes } from '@/data'

export default function GruposEmpresariaisPage() {
  return (
    <ProtectedRoute requiredRole="gerente_suporte">
      <GruposEmpresariaisContent />
    </ProtectedRoute>
  )
}

function GruposEmpresariaisContent() {
  const { usuario } = useAuth()
  const [grupos, setGrupos] = useState<GrupoEmpresarial[]>(gruposEmpresariais)
  const [busca, setBusca] = useState('')
  const [grupoSelecionado, setGrupoSelecionado] = useState<GrupoEmpresarial | null>(null)
  const [modalAberto, setModalAberto] = useState(false)
  const [modalNovoGrupo, setModalNovoGrupo] = useState(false)

  // Filtrar grupos baseado na busca
  const gruposFiltrados = useMemo(() => {
    if (!busca.trim()) return grupos
    
    return grupos.filter(grupo =>
      grupo.nome.toLowerCase().includes(busca.toLowerCase())
    )
  }, [grupos, busca])

  // Função para obter clientes de um grupo
  const getClientesDoGrupo = (grupoId: string): Cliente[] => {
    return clientes.filter(cliente => cliente.grupoEmpresarialId === grupoId)
  }

  // Função para formatar data
  const formatarData = (dataISO: string) => {
    return new Date(dataISO).toLocaleDateString('pt-BR')
  }

  // Estatísticas dos grupos
  const estatisticas = useMemo(() => {
    const totalGrupos = grupos.length
    const gruposAtivos = grupos.filter(g => g.ativo).length
    const totalClientesEmGrupos = grupos.reduce((acc, grupo) => {
      return acc + getClientesDoGrupo(grupo.id).length
    }, 0)
    const clientesIndependentes = clientes.filter(c => !c.grupoEmpresarialId).length

    return {
      totalGrupos,
      gruposAtivos,
      totalClientesEmGrupos,
      clientesIndependentes
    }
  }, [grupos])

  return (
    <div className="container mx-auto p-6 space-y-6">
      
      {/* Cabeçalho */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-2">
            <Users className="h-8 w-8" />
            Grupos Empresariais
          </h1>
          <p className="text-muted-foreground mt-1">
            Gerencie os grupos empresariais e suas empresas vinculadas
          </p>
        </div>
        
        <Button onClick={() => setModalNovoGrupo(true)}>
          <Plus className="h-4 w-4 mr-2" />
          Novo Grupo
        </Button>
      </div>

      {/* Estatísticas */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total de Grupos</p>
                <p className="text-2xl font-bold">{estatisticas.totalGrupos}</p>
              </div>
              <Users className="h-8 w-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Grupos Ativos</p>
                <p className="text-2xl font-bold text-green-600">{estatisticas.gruposAtivos}</p>
              </div>
              <Building2 className="h-8 w-8 text-green-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Clientes em Grupos</p>
                <p className="text-2xl font-bold text-purple-600">{estatisticas.totalClientesEmGrupos}</p>
              </div>
              <Users className="h-8 w-8 text-purple-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Clientes Independentes</p>
                <p className="text-2xl font-bold text-orange-600">{estatisticas.clientesIndependentes}</p>
              </div>
              <Building2 className="h-8 w-8 text-orange-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filtros e Busca */}
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center gap-4">
            <div className="relative flex-1">
              <Search className="h-4 w-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Buscar grupos por nome..."
                value={busca}
                onChange={(e) => setBusca(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Lista de Grupos */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {gruposFiltrados.map(grupo => {
          const clientesDoGrupo = getClientesDoGrupo(grupo.id)
          
          return (
            <Card key={grupo.id} className="hover:shadow-md transition-shadow">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Users className="h-5 w-5" />
                      {grupo.nome}
                    </CardTitle>
                    <div className="flex items-center gap-2 mt-2">
                      <Badge variant={grupo.ativo ? 'default' : 'secondary'}>
                        {grupo.ativo ? 'Ativo' : 'Inativo'}
                      </Badge>
                    </div>
                  </div>
                  
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      setGrupoSelecionado(grupo)
                      setModalAberto(true)
                    }}
                  >
                    <MoreVertical className="h-4 w-4" />
                  </Button>
                </div>
              </CardHeader>
              
              <CardContent className="pt-0">
                <div className="space-y-3">
                  
                  {/* Quantidade de clientes */}
                  <div className="flex items-center gap-2 text-sm">
                    <Building2 className="h-4 w-4 text-muted-foreground" />
                    <span>{clientesDoGrupo.length} cliente(s)</span>
                  </div>
                  
                  {/* Data de criação */}
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar className="h-4 w-4" />
                    <span>Criado em {formatarData(grupo.createdAt)}</span>
                  </div>
                  
                  {/* Lista de clientes (máximo 3) */}
                  {clientesDoGrupo.length > 0 && (
                    <div className="mt-3">
                      <Label className="text-xs text-muted-foreground">Clientes:</Label>
                      <div className="mt-1 space-y-1">
                        {clientesDoGrupo.slice(0, 3).map(cliente => (
                          <div key={cliente.id} className="text-xs bg-muted/50 rounded px-2 py-1">
                            {cliente.nome}
                          </div>
                        ))}
                        {clientesDoGrupo.length > 3 && (
                          <div className="text-xs text-muted-foreground">
                            +{clientesDoGrupo.length - 3} outros...
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                  
                  {/* Ações */}
                  <div className="flex gap-2 pt-2">
                    <Button variant="outline" size="sm" className="flex-1">
                      <Edit2 className="h-3 w-3 mr-1" />
                      Editar
                    </Button>
                    <Link href={`/grupos-empresariais/${grupo.id}`}>
                      <Button variant="outline" size="sm">
                        <FileText className="h-3 w-3 mr-1" />
                        Ver Detalhes
                      </Button>
                    </Link>
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Estado vazio */}
      {gruposFiltrados.length === 0 && (
        <Card>
          <CardContent className="p-8 text-center">
            <Users className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
            <h3 className="text-lg font-semibold mb-2">
              {busca ? 'Nenhum grupo encontrado' : 'Nenhum grupo cadastrado'}
            </h3>
            <p className="text-muted-foreground mb-4">
              {busca 
                ? 'Tente ajustar os filtros de busca.' 
                : 'Comece criando seu primeiro grupo empresarial.'
              }
            </p>
            {!busca && (
              <Button onClick={() => setModalNovoGrupo(true)}>
                <Plus className="h-4 w-4 mr-2" />
                Criar Primeiro Grupo
              </Button>
            )}
          </CardContent>
        </Card>
      )}

      {/* Modal de Detalhes do Grupo */}
      <Dialog open={modalAberto} onOpenChange={setModalAberto}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Users className="h-5 w-5" />
              {grupoSelecionado?.nome}
            </DialogTitle>
          </DialogHeader>
          
          {grupoSelecionado && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm text-muted-foreground">Status</Label>
                  <div className="mt-1">
                    <Badge variant={grupoSelecionado.ativo ? 'default' : 'secondary'}>
                      {grupoSelecionado.ativo ? 'Ativo' : 'Inativo'}
                    </Badge>
                  </div>
                </div>
                
                <div>
                  <Label className="text-sm text-muted-foreground">Clientes Vinculados</Label>
                  <p className="text-lg font-semibold">
                    {getClientesDoGrupo(grupoSelecionado.id).length}
                  </p>
                </div>
                
                <div>
                  <Label className="text-sm text-muted-foreground">Data de Criação</Label>
                  <p>{formatarData(grupoSelecionado.createdAt)}</p>
                </div>
                
                <div>
                  <Label className="text-sm text-muted-foreground">Última Atualização</Label>
                  <p>{formatarData(grupoSelecionado.updatedAt)}</p>
                </div>
              </div>
              
              {/* Lista completa de clientes */}
              <div>
                <Label className="text-sm text-muted-foreground">Clientes do Grupo</Label>
                <div className="mt-2 space-y-2 max-h-48 overflow-y-auto">
                  {getClientesDoGrupo(grupoSelecionado.id).map(cliente => (
                    <Card key={cliente.id} className="p-3">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium">{cliente.nome}</p>
                          <p className="text-sm text-muted-foreground">CNPJ: {cliente.cnpj}</p>
                        </div>
                        <Badge variant={cliente.ativo ? 'default' : 'secondary'}>
                          {cliente.ativo ? 'Ativo' : 'Inativo'}
                        </Badge>
                      </div>
                    </Card>
                  ))}
                  
                  {getClientesDoGrupo(grupoSelecionado.id).length === 0 && (
                    <p className="text-center text-muted-foreground py-4">
                      Nenhum cliente vinculado a este grupo
                    </p>
                  )}
                </div>
              </div>
              
              <div className="flex gap-2 pt-4 border-t">
                <Button variant="default" className="flex-1">
                  <Edit2 className="h-4 w-4 mr-2" />
                  Editar Grupo
                </Button>
                <Button variant="outline">
                  <Plus className="h-4 w-4 mr-2" />
                  Vincular Cliente
                </Button>
                <Button variant="destructive">
                  <Trash2 className="h-4 w-4 mr-2" />
                  Excluir
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Modal de Novo Grupo */}
      <Dialog open={modalNovoGrupo} onOpenChange={setModalNovoGrupo}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Plus className="h-5 w-5" />
              Novo Grupo Empresarial
            </DialogTitle>
          </DialogHeader>
          
          <form className="space-y-4">
            <div>
              <Label htmlFor="nomeGrupo">Nome do Grupo *</Label>
              <Input
                id="nomeGrupo"
                placeholder="Ex: Rede Getan, Grupo Coliseum..."
                required
              />
            </div>
            
            <div className="flex items-center gap-2">
              <input type="checkbox" id="grupoAtivo" defaultChecked />
              <Label htmlFor="grupoAtivo">Grupo ativo</Label>
            </div>
            
            <div className="flex gap-2 pt-4">
              <Button type="submit" className="flex-1">
                <Plus className="h-4 w-4 mr-2" />
                Criar Grupo
              </Button>
              <Button 
                type="button" 
                variant="outline" 
                onClick={() => setModalNovoGrupo(false)}
              >
                Cancelar
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  )
}
