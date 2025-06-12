'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'

export default function EquipamentosPage() {
  const router = useRouter()

  useEffect(() => {
    // Redireciona para a página de status enquanto estiver em desenvolvimento
    router.push('/status')
  }, [router])

  return (
    <div className="p-6">
      <div className="text-center">
        <h1 className="text-2xl font-bold">Redirecionando...</h1>
        <p className="text-muted-foreground">Esta funcionalidade está em desenvolvimento.</p>
      </div>
    </div>
  )
}
