'use client'

import Link from 'next/link'
import { Construction, ArrowLeft, Home, Wrench } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card'

export default function NotFound() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-6">
      <div className="max-w-md w-full">
        <Card className="text-center">
          <CardHeader className="pb-4">
            <div className="mx-auto mb-4 p-4 bg-primary/10 rounded-full w-fit">
              <Construction className="w-8 h-8 text-primary" />
            </div>
            <CardTitle className="text-2xl font-bold">Feature em Desenvolvimento</CardTitle>
            <CardDescription>
              Esta funcionalidade está sendo implementada pela equipe da Ecxus
            </CardDescription>
          </CardHeader>
          
          <CardContent className="space-y-6">
            {/* Status do desenvolvimento */}
            <div className="space-y-3">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Progresso do desenvolvimento:</span>
                <span className="text-primary font-medium">Em andamento</span>
              </div>
              
              <div className="w-full bg-muted rounded-full h-2">
                <div className="bg-primary h-2 rounded-full w-1/3 transition-all duration-300"></div>
              </div>
            </div>

            {/* Features implementadas */}
            <div className="text-left space-y-3">
              <h4 className="text-sm font-medium text-foreground">Status das Features:</h4>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-muted-foreground">Dashboard Principal</span>
                  <span className="text-green-500 text-xs font-medium ml-auto">Concluído</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Wrench className="w-2 h-2 text-primary" />
                  <span className="text-muted-foreground">Cadastro de Empresas</span>
                  <span className="text-primary text-xs font-medium ml-auto">Desenvolvendo</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <div className="w-2 h-2 bg-muted-foreground rounded-full"></div>
                  <span className="text-muted-foreground">Cadastro de Equipamentos</span>
                  <span className="text-muted-foreground text-xs ml-auto">Planejado</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <div className="w-2 h-2 bg-muted-foreground rounded-full"></div>
                  <span className="text-muted-foreground">Sistema de Associações</span>
                  <span className="text-muted-foreground text-xs ml-auto">Planejado</span>
                </div>
              </div>
            </div>

            {/* Estimativa */}
            <div className="bg-muted/50 rounded-lg p-4 text-left">
              <div className="text-sm text-muted-foreground mb-1">Previsão de conclusão:</div>
              <div className="text-lg font-semibold text-primary">2-3 sprints</div>
              <div className="text-xs text-muted-foreground mt-1">
                Acompanhe o desenvolvimento no planejamento do projeto
              </div>
            </div>

            {/* Ações */}
            <div className="flex flex-col gap-3">
              <Link 
                href="/"
                className="flex items-center justify-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-md hover:bg-primary/90 transition-colors font-medium"
              >
                <Home className="w-4 h-4" />
                Voltar ao Dashboard
              </Link>
              
              <Link 
                href="/"
                className="flex items-center justify-center gap-2 border border-border text-foreground px-4 py-2 rounded-md hover:bg-muted transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                Página Anterior
              </Link>
            </div>

            {/* Footer */}
            <div className="border-t border-border pt-4 text-xs text-muted-foreground">
              <div className="flex items-center justify-center gap-2">
                <div className="w-4 h-4 bg-primary rounded-full flex items-center justify-center">
                  <span className="text-primary-foreground font-bold text-xs">E</span>
                </div>
                <span>Sistema Matrix - Ecxus Tecnologia</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
