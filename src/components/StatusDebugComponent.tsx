'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { 
  Database,
  CheckCircle,
  Building2,
  Users,
  MapPin,
  Clock
} from 'lucide-react'
import { clientes } from '@/data'

export function StatusDebugComponent() {
  // Calcular estatísticas com a nova estrutura Cliente → Suite
  const totalSuites = clientes.reduce((total, cliente) => total + cliente.locais.length, 0)
  
  // Para calcular cidades únicas, vamos contar clientes únicos (cada cliente tem um endereço/cidade)
  const cidadesUnicas = new Set(clientes.map(c => c.enderecoId)).size

  return (
    <Card className="border-dashed border-2 opacity-75 hover:opacity-100 transition-opacity">
      <CardHeader className="pb-3">
        <CardTitle className="text-sm font-medium flex items-center gap-2">
          <Database className="h-4 w-4" />
          Status dos Dados - POC (Dados de Teste)
          <Badge variant="default" className="ml-auto">
            <CheckCircle className="h-4 w-4 text-green-500" />
            Dados mockados carregados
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
            <span className="font-medium">{totalSuites}</span>
            <span className="text-muted-foreground text-xs">suítes</span>
          </div>
          
          <div className="flex items-center gap-2">
            <MapPin className="h-3 w-3 text-orange-500" />
            <span className="font-medium">{cidadesUnicas}</span>
            <span className="text-muted-foreground text-xs">endereços</span>
          </div>
          
          <div className="flex items-center gap-2">
            <MapPin className="h-3 w-3 text-purple-500" />
            <span className="font-medium">BR</span>
            <span className="text-muted-foreground text-xs">país</span>
          </div>
        </div>

        <div className="text-xs text-muted-foreground flex items-center gap-1">
          <Clock className="h-3 w-3" />
          Sistema usando dados mockados para demonstração (POC)
        </div>
        
        {/* Informação sobre a estrutura atual */}
        <div className="text-xs text-muted-foreground border-t pt-2">
          <strong>Estrutura:</strong> Cliente → Suite (sem unidades intermediárias)
          <br />
          <strong>Fonte:</strong> Dados de teste (src/data/)
        </div>
      </CardContent>
    </Card>
  )
}
