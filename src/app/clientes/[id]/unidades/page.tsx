'use client'

import { useEffect } from 'react'
import { useRouter, useParams } from 'next/navigation'
import { Card, CardContent } from '../../../../components/ui/card'
import { ArrowRight, AlertTriangle } from 'lucide-react'

export default function ClienteUnidadesRedirectPage() {
  const router = useRouter()
  const params = useParams()

  useEffect(() => {
    // Redirecionar após 3 segundos
    const timer = setTimeout(() => {
      // Redirecionar para a página de detalhes do cliente
      router.push(`/clientes/${params.id}`)
    }, 3000)

    return () => clearTimeout(timer)
  }, [router, params.id])

  return (
    <div className="p-6 max-w-2xl mx-auto space-y-6">
      <Card className="border-orange-200 bg-orange-50">
        <CardContent className="pt-6">
          <div className="text-center space-y-4">
            <AlertTriangle className="h-12 w-12 text-orange-500 mx-auto" />
            
            <div>
              <h1 className="text-2xl font-bold text-orange-800">
                Estrutura Atualizada
              </h1>
              <p className="text-orange-700 mt-2">
                O gerenciamento foi reestruturado para a nova arquitetura.
              </p>
            </div>
            
            <div className="bg-white p-4 rounded-lg border border-orange-200">
              <p className="text-sm text-orange-800 mb-3">
                <strong>Nova estrutura do sistema:</strong>
              </p>
              <div className="text-sm text-orange-700 space-y-2">
                <div className="flex items-center gap-2">
                  <span>Cliente</span>
                  <ArrowRight className="h-4 w-4" />
                  <span>Suítes</span>
                  <ArrowRight className="h-4 w-4" />
                  <span>Categorias</span>
                </div>
                <p className="text-xs text-orange-600 mt-2">
                  Agora cada cliente possui suítes diretamente, organizadas por categorias.
                </p>
              </div>
            </div>

            <div className="text-sm text-orange-600">
              Redirecionando para <strong>detalhes do cliente</strong> em 3 segundos...
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}