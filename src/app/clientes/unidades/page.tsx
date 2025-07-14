'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Card, CardContent } from '../../../components/ui/card'
import { ArrowRight, AlertTriangle } from 'lucide-react'

export default function UnidadesRedirectPage() {
  const router = useRouter()

  useEffect(() => {
    // Redirecionar após 3 segundos
    const timer = setTimeout(() => {
      router.push('/clientes/suites')
    }, 3000)

    return () => clearTimeout(timer)
  }, [router])

  return (
    <div className="p-6 max-w-2xl mx-auto space-y-6">
      <Card className="border-orange-200 bg-orange-50">
        <CardContent className="pt-6">
          <div className="text-center space-y-4">
            <AlertTriangle className="h-12 w-12 text-orange-500 mx-auto" />
            
            <div>
              <h1 className="text-2xl font-bold text-orange-800">
                Página Movida
              </h1>
              <p className="text-orange-700 mt-2">
                O gerenciamento de unidades foi reestruturado.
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
                  <span>Categorias de Suíte</span>
                </div>
              </div>
            </div>

            <div className="text-sm text-orange-600">
              Redirecionando para <strong>Gerenciar Suítes</strong> em 3 segundos...
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}