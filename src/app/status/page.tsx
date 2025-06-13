'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card'
import { Button } from '../../components/ui/button'
import { Badge } from '../../components/ui/badge'
import { 
  ArrowLeft,
  BarChart3,
  Building2,
  Wrench,
  Link as LinkIcon,
  CheckCircle,
  Clock,
  AlertCircle,
  Calendar,
  Zap
} from 'lucide-react'

interface FeatureStatus {
  id: string
  name: string
  description: string
  status: 'concluido' | 'desenvolvendo' | 'planejado' | 'em_andamento'
  progress: number
  sprint?: string
  estimatedCompletion?: string
}

const features: FeatureStatus[] = [
  {
    id: 'dashboard',
    name: 'Dashboard Principal',
    description: 'Visão geral com métricas e gráficos interativos',
    status: 'concluido',
    progress: 100,
    sprint: 'Sprint 1-2'
  },
  {
    id: 'clientes',
    name: 'Cadastro de Clientes',
    description: 'Sistema completo de gestão de clientes, unidades e suítes',
    status: 'concluido',
    progress: 100,
    sprint: 'Sprint 3-4'
  },
  {
    id: 'equipamentos',
    name: 'Cadastro de Equipamentos',
    description: 'Formulário de cadastro e gestão de equipamentos',
    status: 'desenvolvendo',
    progress: 45,
    sprint: 'Sprint 5',
    estimatedCompletion: '1-2 dias'
  },
  {
    id: 'associacoes',
    name: 'Sistema de Associações',
    description: 'Interface para associar equipamentos às suítes',
    status: 'planejado',
    progress: 0,
    sprint: 'Sprint 6',
    estimatedCompletion: '3-4 dias'
  }
]

const getStatusIcon = (status: string) => {
  switch (status) {
    case 'concluido':
      return <CheckCircle className="h-4 w-4 text-green-500" />
    case 'desenvolvendo':
    case 'em_andamento':
      return <Clock className="h-4 w-4 text-blue-500" />
    case 'planejado':
      return <AlertCircle className="h-4 w-4 text-yellow-500" />
    default:
      return <AlertCircle className="h-4 w-4 text-gray-500" />
  }
}

const getStatusColor = (status: string) => {
  switch (status) {
    case 'concluido':
      return 'text-green-600 bg-green-50 border-green-200'
    case 'desenvolvendo':
    case 'em_andamento':
      return 'text-blue-600 bg-blue-50 border-blue-200'
    case 'planejado':
      return 'text-yellow-600 bg-yellow-50 border-yellow-200'
    default:
      return 'text-gray-600 bg-gray-50 border-gray-200'
  }
}

const getStatusText = (status: string) => {
  switch (status) {
    case 'concluido':
      return 'Concluído'
    case 'desenvolvendo':
      return 'Desenvolvendo'
    case 'em_andamento':
      return 'Em andamento'
    case 'planejado':
      return 'Planejado'
    default:
      return 'Indefinido'
  }
}

const getFeatureIcon = (id: string) => {
  switch (id) {
    case 'dashboard':
      return <BarChart3 className="h-8 w-8 text-blue-500" />
    case 'clientes':
      return <Building2 className="h-8 w-8 text-green-500" />
    case 'equipamentos':
      return <Wrench className="h-8 w-8 text-orange-500" />
    case 'associacoes':
      return <LinkIcon className="h-8 w-8 text-purple-500" />
    default:
      return <Zap className="h-8 w-8 text-gray-500" />
  }
}

export default function StatusPage() {
  const [selectedFeature, setSelectedFeature] = useState<string | null>(null)

  const overallProgress = Math.round(
    features.reduce((sum, feature) => sum + feature.progress, 0) / features.length
  )

  const completedFeatures = features.filter(f => f.status === 'concluido').length
  const inProgressFeatures = features.filter(f => f.status === 'desenvolvendo' || f.status === 'em_andamento').length
  const plannedFeatures = features.filter(f => f.status === 'planejado').length

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <div className="max-w-4xl mx-auto p-6 space-y-6">
        {/* Header */}
        <div className="text-center space-y-4">
          <div className="flex justify-center">
            <div className="p-4 rounded-full bg-blue-500/20 border border-blue-500/30">
              <Zap className="h-12 w-12 text-blue-400" />
            </div>
          </div>
          
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">
              Feature em Desenvolvimento
            </h1>
            <p className="text-gray-400 max-w-md mx-auto">
              Esta funcionalidade está sendo implementada pela equipe da Ecxus
            </p>
          </div>
        </div>

        {/* Progress Overview */}
        <Card className="bg-gray-900 border-gray-800">
          <CardHeader className="text-center">
            <CardTitle className="text-white">Progresso do desenvolvimento:</CardTitle>
            <div className="flex items-center justify-center gap-2 mt-2">
              <Badge variant="outline" className="text-blue-400 border-blue-400">
                Em andamento
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Progress Bar */}
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Progresso Geral</span>
                <span className="text-white font-medium">{overallProgress}%</span>
              </div>
              <div className="w-full bg-gray-800 rounded-full h-3">
                <div 
                  className="bg-gradient-to-r from-blue-500 to-blue-400 h-3 rounded-full transition-all duration-300"
                  style={{ width: `${overallProgress}%` }}
                />
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 pt-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-green-400">{completedFeatures}</div>
                <div className="text-xs text-gray-400">Concluídas</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-400">{inProgressFeatures}</div>
                <div className="text-xs text-gray-400">Em desenvolvimento</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-yellow-400">{plannedFeatures}</div>
                <div className="text-xs text-gray-400">Planejadas</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Features Status */}
        <Card className="bg-gray-900 border-gray-800">
          <CardHeader>
            <CardTitle className="text-white">Status das Features:</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {features.map((feature) => (
              <div
                key={feature.id}
                className="flex items-center justify-between p-4 rounded-lg bg-gray-800/50 border border-gray-700 hover:border-gray-600 transition-colors cursor-pointer"
                onClick={() => setSelectedFeature(selectedFeature === feature.id ? null : feature.id)}
              >
                <div className="flex items-center gap-3">
                  <div className="flex-shrink-0">
                    {getFeatureIcon(feature.id)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      {getStatusIcon(feature.status)}
                      <span className="font-medium text-white">{feature.name}</span>
                    </div>
                    <p className="text-sm text-gray-400">{feature.description}</p>
                    {selectedFeature === feature.id && feature.estimatedCompletion && (
                      <div className="mt-2 flex items-center gap-2 text-xs text-blue-400">
                        <Calendar className="h-3 w-3" />
                        <span>Previsão: {feature.estimatedCompletion}</span>
                      </div>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Badge 
                    variant="outline" 
                    className={`${getStatusColor(feature.status)} text-xs`}
                  >
                    {getStatusText(feature.status)}
                  </Badge>
                  {feature.status !== 'planejado' && (
                    <div className="text-right">
                      <div className="text-sm font-medium text-white">{feature.progress}%</div>
                      <div className="w-16 bg-gray-700 rounded-full h-1.5 mt-1">
                        <div 
                          className="bg-blue-500 h-1.5 rounded-full transition-all"
                          style={{ width: `${feature.progress}%` }}
                        />
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Completion Estimate */}
        <Card className="bg-gray-900 border-gray-800">
          <CardContent className="pt-6 text-center">
            <div className="space-y-2">
              <h3 className="text-lg font-medium text-white">Previsão de conclusão:</h3>
              <div className="text-3xl font-bold text-blue-400">2-3 sprints</div>
              <p className="text-sm text-gray-400">
                Acompanhe o desenvolvimento no planejamento do projeto
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 pt-4">
          <Link href="/" className="flex-1">
            <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">
              <BarChart3 className="h-4 w-4 mr-2" />
              Voltar ao Dashboard
            </Button>
          </Link>
          <Link href="/clientes" className="flex-1">
            <Button variant="outline" className="w-full border-gray-700 text-gray-300 hover:bg-gray-800">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Página Anterior
            </Button>
          </Link>
        </div>

        {/* Footer */}
        <div className="text-center pt-8 border-t border-gray-800">
          <div className="flex items-center justify-center gap-2 text-sm text-gray-400">
            <div className="flex items-center gap-1">
              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
              <span>Sistema Matrix - Ecxus Tecnologia</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
