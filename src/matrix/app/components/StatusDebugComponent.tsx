'use client'

import { useRealData } from '../hooks/useRealData'
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card'
import { Badge } from '../components/ui/badge'
import { 
  Database,
  CheckCircle,
  XCircle,
  Loader2,
  Building2,
  Users,
  MapPin,
  Clock
} from 'lucide-react'

export function StatusDebugComponent() {
  const { clientes, loading, error } = useRealData()

  // Calcular estatísticas
  const totalUnidades = clientes.reduce((total, cliente) => total + cliente.unidades.length, 0)
  const estadosUnicos = new Set(clientes.flatMap(c => c.unidades.map(u => u.endereco.estado))).size
  const cidadesUnicas = new Set(clientes.flatMap(c => c.unidades.map(u => u.endereco.cidade))).size

  const getStatusIcon = () => {
    if (loading) return <Loader2 className="h-4 w-4 animate-spin text-blue-500" />
    if (error) return <XCircle className="h-4 w-4 text-red-500" />
    return <CheckCircle className="h-4 w-4 text-green-500" />
  }

  const getStatusText = () => {
    if (loading) return 'Carregando...'
    if (error) return 'Erro (usando fallback)'
    return 'Dados carregados'
  }

  const getStatusVariant = () => {
    if (loading) return 'secondary'
    if (error) return 'destructive'
    return 'default'
  }

  return (
    <Card className="border-dashed border-2 opacity-75 hover:opacity-100 transition-opacity">
      <CardHeader className="pb-3">
        <CardTitle className="text-sm font-medium flex items-center gap-2">
          <Database className="h-4 w-4" />
          Status dos Dados - Fase 2
          <Badge variant={getStatusVariant()} className="ml-auto">
            {getStatusIcon()}
            {getStatusText()}
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
          <div className="flex items-center gap-2">
            <Users className="h-3 w-3 text-blue-500" />
            <span className="font-medium">{clientes.length}</span>
            <span className="text-muted-foreground text-xs">clientes</span>
          </div>
          
          <div className="flex items-center gap-2">
            <Building2 className="h-3 w-3 text-green-500" />
            <span className="font-medium">{totalUnidades}</span>
            <span className="text-muted-foreground text-xs">unidades</span>
          </div>
          
          <div className="flex items-center gap-2">
            <MapPin className="h-3 w-3 text-purple-500" />
            <span className="font-medium">{estadosUnicos}</span>
            <span className="text-muted-foreground text-xs">estados</span>
          </div>
          
          <div className="flex items-center gap-2">
            <MapPin className="h-3 w-3 text-orange-500" />
            <span className="font-medium">{cidadesUnicas}</span>
            <span className="text-muted-foreground text-xs">cidades</span>
          </div>
        </div>

        {error && (
          <div className="text-xs text-muted-foreground bg-destructive/10 p-2 rounded">
            <strong>Erro:</strong> {error}
            <br />
            <em>Sistema usando dados de fallback para demonstração.</em>
          </div>
        )}

        <div className="text-xs text-muted-foreground flex items-center gap-1">
          <Clock className="h-3 w-3" />
          Última atualização: {new Date().toLocaleTimeString('pt-BR')}
        </div>
      </CardContent>
    </Card>
  )
}
