import { useEffect } from 'react'
import { useRouter } from 'next/navigation'

interface RedirectToStatusProps {
  children?: React.ReactNode
}

export function RedirectToStatus({ children }: RedirectToStatusProps) {
  const router = useRouter()

  useEffect(() => {
    router.push('/status')
  }, [router])

  return (
    <div className="p-6">
      <div className="text-center">
        <h1 className="text-2xl font-bold">Redirecionando...</h1>
        <p className="text-muted-foreground">Esta funcionalidade está em desenvolvimento.</p>
        {children}
      </div>
    </div>
  )
}
