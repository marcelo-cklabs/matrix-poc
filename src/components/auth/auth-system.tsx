'use client'

import { useState, createContext, useContext, useEffect, ReactNode } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Badge } from '@/components/ui/badge'
import { Loader2, LogIn, LogOut, User, Shield, Clock } from 'lucide-react'
import { UsuarioEcxus } from '@/types'

// Contexto de autenticação
interface AuthContextType {
  usuario: UsuarioEcxus | null
  isLoggedIn: boolean
  isGerente: boolean
  isTecnico: boolean
  login: (email: string, senha: string) => Promise<boolean>
  logout: () => void
  loading: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

// Provider de autenticação
interface AuthProviderProps {
  children: ReactNode
  usuariosEcxus: UsuarioEcxus[]
}

export function AuthProvider({ children, usuariosEcxus }: AuthProviderProps) {
  const [usuario, setUsuario] = useState<UsuarioEcxus | null>(null)
  const [loading, setLoading] = useState(false)

  // Simular login com dados mockados
  const login = async (email: string, senha: string): Promise<boolean> => {
    setLoading(true)
    
    try {
      // Simular delay de API
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // Buscar usuário por email (senha é ignorada no mock)
      const usuarioEncontrado = usuariosEcxus.find(u => 
        u.email.toLowerCase() === email.toLowerCase() && u.ativo
      )
      
      if (usuarioEncontrado) {
        // Atualizar último login
        const usuarioComLogin = {
          ...usuarioEncontrado,
          ultimoLogin: new Date().toISOString()
        }
        
        setUsuario(usuarioComLogin)
        
        // Persistir no localStorage (simulado)
        if (typeof window !== 'undefined') {
          localStorage.setItem('matriz_usuario_ecxus', JSON.stringify(usuarioComLogin))
        }
        
        return true
      }
      
      return false
    } catch (error) {
      console.error('Erro no login:', error)
      return false
    } finally {
      setLoading(false)
    }
  }

  const logout = () => {
    setUsuario(null)
    if (typeof window !== 'undefined') {
      localStorage.removeItem('matriz_usuario_ecxus')
    }
  }

  // Verificar se há usuário logado no localStorage ao inicializar
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const usuarioSalvo = localStorage.getItem('matriz_usuario_ecxus')
      if (usuarioSalvo) {
        try {
          const usuarioData = JSON.parse(usuarioSalvo)
          // Verificar se o usuário ainda está ativo
          const usuarioAtivo = usuariosEcxus.find(u => u.id === usuarioData.id && u.ativo)
          if (usuarioAtivo) {
            setUsuario(usuarioAtivo)
          } else {
            // Usuário não está mais ativo, fazer logout
            logout()
          }
        } catch (error) {
          console.error('Erro ao recuperar usuário do localStorage:', error)
          logout()
        }
      }
    }
  }, [usuariosEcxus])

  const value: AuthContextType = {
    usuario,
    isLoggedIn: !!usuario,
    isGerente: usuario?.perfil === 'gerente_suporte',
    isTecnico: usuario?.perfil === 'tecnico_suporte',
    login,
    logout,
    loading
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}

// Hook para usar o contexto de autenticação
export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth deve ser usado dentro de um AuthProvider')
  }
  return context
}

// Componente de formulário de login
interface LoginFormProps {
  onLoginSuccess?: () => void
  titulo?: string
  compacto?: boolean
}

export function LoginForm({ 
  onLoginSuccess, 
  titulo = 'Login - Sistema Matrix',
  compacto = false 
}: LoginFormProps) {
  const { login, loading } = useAuth()
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [erro, setErro] = useState('')
  const [mostrarSenhasDemo, setMostrarSenhasDemo] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setErro('')
    
    if (!email.trim() || !senha.trim()) {
      setErro('Email e senha são obrigatórios')
      return
    }

    const sucesso = await login(email, senha)
    
    if (sucesso) {
      onLoginSuccess?.()
    } else {
      setErro('Email não encontrado ou usuário inativo')
    }
  }

  // Usuários demo para facilitar o teste
  const usuariosDemo = [
    { nome: 'Carlos Silva (Gerente)', email: 'carlos.silva@ecxus.com.br', perfil: 'Gerente' },
    { nome: 'Ana Paula (Técnica)', email: 'ana.oliveira@ecxus.com.br', perfil: 'Técnica' },
    { nome: 'João Marcos (Técnico)', email: 'joao.santos@ecxus.com.br', perfil: 'Técnico' },
  ]

  return (
    <Card className={`w-full max-w-md mx-auto ${compacto ? 'p-4' : ''}`}>
      <CardHeader className={compacto ? 'pb-4' : ''}>
        <CardTitle className="flex items-center gap-2 text-center">
          <LogIn className="h-5 w-5" />
          {titulo}
        </CardTitle>
      </CardHeader>
      
      <CardContent className={compacto ? 'pt-0' : ''}>
        <form onSubmit={handleSubmit} className="space-y-4">
          
          {/* Email */}
          <div className="space-y-2">
            <Label htmlFor="email">Email Ecxus</Label>
            <Input
              id="email"
              type="email"
              placeholder="seu.email@ecxus.com.br"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={loading}
              required
            />
          </div>

          {/* Senha */}
          <div className="space-y-2">
            <Label htmlFor="senha">Senha</Label>
            <Input
              id="senha"
              type="password"
              placeholder="Digite sua senha"
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              disabled={loading}
              required
            />
          </div>

          {/* Erro */}
          {erro && (
            <Alert variant="destructive">
              <AlertDescription>{erro}</AlertDescription>
            </Alert>
          )}

          {/* Botão de login */}
          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                Entrando...
              </>
            ) : (
              <>
                <LogIn className="h-4 w-4 mr-2" />
                Entrar
              </>
            )}
          </Button>
        </form>

        {/* Usuários demo para teste */}
        <div className="mt-6 pt-4 border-t">
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={() => setMostrarSenhasDemo(!mostrarSenhasDemo)}
            className="w-full text-xs"
          >
            {mostrarSenhasDemo ? 'Ocultar' : 'Mostrar'} Usuários Demo
          </Button>
          
          {mostrarSenhasDemo && (
            <div className="mt-3 space-y-2">
              <p className="text-xs text-muted-foreground">
                Clique para testar (senha não é necessária):
              </p>
              {usuariosDemo.map((user, index) => (
                <Button
                  key={index}
                  variant="outline"
                  size="sm"
                  className="w-full justify-start text-xs"
                  onClick={() => {
                    setEmail(user.email)
                    setSenha('demo123')
                  }}
                >
                  <User className="h-3 w-3 mr-2" />
                  {user.nome} - {user.perfil}
                </Button>
              ))}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}

// Componente de informações do usuário logado
export function PerfilUsuario({ compacto = false }: { compacto?: boolean }) {
  const { usuario, logout, isGerente } = useAuth()

  if (!usuario) return null

  const formatarUltimoLogin = (dataLogin?: string) => {
    if (!dataLogin) return 'Nunca'
    
    const data = new Date(dataLogin)
    return data.toLocaleString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  if (compacto) {
    return (
      <div className="flex items-center gap-2">
        <div className="flex items-center gap-2">
          <User className="h-4 w-4" />
          <span className="font-medium">{usuario.nome.split(' ')[0]}</span>
          <Badge variant={isGerente ? 'default' : 'secondary'} className="text-xs">
            {isGerente ? 'Gerente' : 'Técnico'}
          </Badge>
        </div>
        <Button variant="ghost" size="sm" onClick={logout}>
          <LogOut className="h-4 w-4" />
        </Button>
      </div>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <User className="h-5 w-5" />
            Usuário Logado
          </div>
          <Button variant="ghost" size="sm" onClick={logout}>
            <LogOut className="h-4 w-4 mr-2" />
            Sair
          </Button>
        </CardTitle>
      </CardHeader>
      
      <CardContent>
        <div className="space-y-3">
          <div>
            <Label className="text-xs text-muted-foreground">Nome</Label>
            <p className="font-medium">{usuario.nome}</p>
          </div>
          
          <div>
            <Label className="text-xs text-muted-foreground">Email</Label>
            <p className="text-sm">{usuario.email}</p>
          </div>
          
          <div>
            <Label className="text-xs text-muted-foreground">Perfil</Label>
            <div className="flex items-center gap-2">
              {isGerente ? (
                <Shield className="h-4 w-4 text-blue-500" />
              ) : (
                <User className="h-4 w-4 text-green-500" />
              )}
              <Badge variant={isGerente ? 'default' : 'secondary'}>
                {isGerente ? 'Gerente de Suporte' : 'Técnico de Suporte'}
              </Badge>
            </div>
          </div>
          
          {usuario.telefone && (
            <div>
              <Label className="text-xs text-muted-foreground">Telefone</Label>
              <p className="text-sm">{usuario.telefone}</p>
            </div>
          )}
          
          <div>
            <Label className="text-xs text-muted-foreground">Último Login</Label>
            <p className="text-sm flex items-center gap-1">
              <Clock className="h-3 w-3" />
              {formatarUltimoLogin(usuario.ultimoLogin)}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

// HOC para proteger rotas
interface ProtectedRouteProps {
  children: ReactNode
  requiredRole?: 'gerente_suporte' | 'tecnico_suporte'
  fallback?: ReactNode
}

export function ProtectedRoute({ 
  children, 
  requiredRole,
  fallback 
}: ProtectedRouteProps) {
  const { isLoggedIn, usuario } = useAuth()

  if (!isLoggedIn) {
    return fallback || <LoginForm titulo="Acesso Restrito" />
  }

  if (requiredRole && usuario?.perfil !== requiredRole) {
    return (
      <Card className="max-w-md mx-auto mt-8">
        <CardContent className="pt-6">
          <Alert variant="destructive">
            <Shield className="h-4 w-4" />
            <AlertDescription>
              Você não tem permissão para acessar esta área.
              {requiredRole === 'gerente_suporte' && ' Apenas gerentes podem acessar.'}
            </AlertDescription>
          </Alert>
        </CardContent>
      </Card>
    )
  }

  return <>{children}</>
}

// Hook para verificar permissões
export function usePermissions() {
  const { usuario, isGerente, isTecnico } = useAuth()

  return {
    // Permissões de chamados
    podeAbrirChamado: isGerente || isTecnico,
    podeAtribuirChamado: isGerente,
    podeAlterarQualquerChamado: isGerente,
    podeAlterarPropriosChamados: isTecnico,
    podeFeecharChamado: isGerente || isTecnico,
    
    // Permissões de cadastros
    podeCadastrarClientes: isGerente,
    podeEditarClientes: isGerente,
    podeExcluirClientes: isGerente,
    
    // Permissões de equipamentos
    podeCadastrarEquipamentos: isGerente || isTecnico,
    podeAssociarEquipamentos: isGerente || isTecnico,
    
    // Permissões de relatórios
    podeVerRelatoriosCompletos: isGerente,
    podeVerRelatoriosProprios: isTecnico,
    
    // Informações do usuário
    usuarioId: usuario?.id,
    nomeUsuario: usuario?.nome,
    isGerente,
    isTecnico
  }
}
