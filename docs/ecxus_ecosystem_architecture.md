# Ecxus Ecosystem - Modern TypeScript Stack

## 🎯 Stack Tecnológica Moderna

### **Frontend**

- **Next.js 14** (App Router) + **TypeScript**
- **Tailwind CSS** + **shadcn/ui** (componentes modernos)
- **React Query/TanStack Query** (state management + cache)
- **React Hook Form** + **Zod** (forms + validação)
- **Lucide React** (ícones consistentes)

### **Backend**

- **Node.js** + **TypeScript**
- **Fastify**, **Hono**, **Express** ou **AdonisJS**? Qual a melhor escolha?
- **Prisma ORM** (type-safe database)
- **Zod** (validação de schemas)
- **Winston** (logging estruturado)

### **Database**

- **PostgreSQL 15+** (AWS RDS)
- **Redis** (cache + sessions + real-time)

### **Infrastructure (AWS)**

- **Frontend:** Vercel (deploy automático) ou AWS Amplify
- **Backend APIs:** AWS ECS/Fargate ou AWS Lambda
- **Database:** AWS RDS PostgreSQL
- **Cache:** AWS ElastiCache (Redis)
- **Storage:** AWS S3 (arquivos/imagens)
- **CDN:** AWS CloudFront

### **Real-time & Communication**

- **Socket.io** (WebSockets para tempo real)
- **AWS SQS** (filas de mensagens)
- **AWS SNS** (notificações push)

### **Auth & Security**

- **NextAuth.js** v5 ou **Clerk** (autenticação moderna)
- **JWT** + **Refresh Tokens**
- **RBAC** (Role-Based Access Control)

### **DevOps & Monitoring**

- **Docker** + **Docker Compose**
- **Bitbucket Pipelines** (CI/CD integrado)
- **AWS CloudWatch** (logs + métricas)
- **Sentry** (error tracking)
- **Prisma Migrate** (versionamento DB)

### **Project Management (Integração Atlassian)**

- **Jira** - Tasks, Epics, Roadmap
- **Bitbucket** - Repositórios Git
- **Confluence** - Documentação técnica (recomendado)
- **Jira ↔ Bitbucket** - Link automático commits/PRs

---

## 🏗️ Arquitetura Revisada

```
┌─────────────────────── FRONTEND ──────────────────────────┐
│                                                           │
│  🌐 Next.js App (Vercel/AWS Amplify)                     │
│  ├── /dashboard - Dashboard Executivo                     │
│  ├── /matrix - Monitoramento de Painéis                  │
│  ├── /pcp - Controle de Produção                         │
│  ├── /maintenance - Ordens de Serviço                    │
│  └── /admin - Gestão de Usuários                         │
│                                                           │
│  💼 Tech: Next.js + TypeScript + Tailwind + shadcn/ui    │
│                                                           │
└───────────────────────────────────────────────────────────┘
                                    │
                                    │ HTTP/WebSocket
                                    ▼
┌─────────────────────── BACKEND (AWS) ─────────────────────┐
│                                                           │
│  🔀 API Gateway (AWS ALB)                                │
│  ├── Authentication Middleware                            │
│  ├── Rate Limiting                                        │
│  └── Load Balancing                                       │
│                                                           │
│  🚀 Microservices (ECS/Fargate)                          │
│  ┌─────────────┐ ┌─────────────┐ ┌─────────────┐        │
│  │ Core API    │ │ Matrix API  │ │ PCP API     │        │
│  │ (Auth,User, │ │ (Monitor,   │ │ (Production,│        │
│  │ Equipment)  │ │ Firmware)   │ │ Orders)     │        │
│  └─────────────┘ └─────────────┘ └─────────────┘        │
│                                                           │
│  💼 Tech: Node.js + TypeScript + Fastify + Prisma       │
│                                                           │
└───────────────────────────────────────────────────────────┘
                                    │
                                    ▼
┌─────────────────────── DATABASE ──────────────────────────┐
│                                                           │
│  🐘 PostgreSQL (AWS RDS)                                 │
│  ├── Core Schema (equipment, clients, users)             │
│  ├── Matrix Schema (monitoring, firmware, configs)       │
│  ├── PCP Schema (orders, production, quality)            │
│  └── Maintenance Schema (work_orders, repairs)           │
│                                                           │
│  🔄 Redis (AWS ElastiCache)                              │
│  ├── Session Storage                                      │
│  ├── API Caching                                         │
│  └── Real-time Data                                      │
│                                                           │
└───────────────────────────────────────────────────────────┘

┌─────────────────── ON-PREMISE (Clientes) ─────────────────┐
│                                                           │
│  🔄 Matrix Agent (Node.js/Rust)                          │
│  ├── Panel Discovery (UDP broadcast)                     │
│  ├── Firmware Updates (TFTP)                             │
│  ├── Status Monitoring                                   │
│  └── Cloud Sync (HTTP APIs)                              │
│                                                           │
│  💼 Tech: Node.js + TypeScript ou Rust                   │
│                                                           │
└───────────────────────────────────────────────────────────┘
```

---

## 🔧 Integração com Stack Atlassian

### **Bitbucket Configuration**

```yaml
# bitbucket-pipelines.yml
image: node:18

definitions:
  services:
    postgres:
      image: postgres:15
      variables:
        POSTGRES_DB: matrix_test
        POSTGRES_USER: postgres
        POSTGRES_PASSWORD: postgres

pipelines:
  default:
    - step:
        name: Build and Test
        services:
          - postgres
        script:
          - npm install
          - npm run build
          - npm run test
          - npm run db:migrate
        artifacts:
          - dist/**

  branches:
    main:
      - step:
          name: Deploy to Production
          deployment: production
          script:
            - npm run deploy:aws

    develop:
      - step:
          name: Deploy to Staging
          deployment: staging
          script:
            - npm run deploy:staging
```

### **Jira Integration**

- **Epic:** Ecxus Ecosystem Migration
  - **Story:** MATRIX-001 - Protótipo Web Matrix
  - **Story:** MATRIX-002 - Matrix Agent Rewrite
  - **Story:** PCP-001 - Controle de Produção
  - **Bug:** MATRIX-BUG-001 - Firmware update fails

### **Branch Strategy (Bitbucket)**

```
main/
├── develop/
├── feature/MATRIX-001-web-prototype
├── feature/PCP-001-production-control
├── hotfix/MATRIX-BUG-001-firmware-fix
└── release/v1.0.0
```

### **Commit Message Convention**

```bash
# Exemplos vinculados ao Jira
git commit -m "MATRIX-001: Add equipment dashboard component"
git commit -m "PCP-001: Implement production order creation"
git commit -m "MATRIX-BUG-001: Fix firmware update timeout"
```

---

## 🛣️ Roadmap Detalhado

### **🎯 Fase 1: Protótipo Web Matrix (1-2 meses)**

#### **Objetivos:**

- ✅ Protótipo funcional com dados mockados
- ✅ Validar UX/UI com usuários atuais do Matrix
- ✅ Definir APIs necessárias

#### **Deliverables:**

```
matrix-prototype/
├── app/
│   ├── dashboard/page.tsx          # Dashboard principal
│   ├── equipment/page.tsx          # Lista de equipamentos
│   ├── equipment/[id]/page.tsx     # Detalhe do equipamento
│   ├── monitoring/page.tsx         # Monitoramento em tempo real
│   └── updates/page.tsx            # Atualizações de firmware
├── components/
│   ├── ui/                         # shadcn/ui components
│   ├── EquipmentCard.tsx
│   ├── StatusBadge.tsx
│   └── MonitoringChart.tsx
├── lib/
│   ├── mock-data.ts               # Dados de teste
│   ├── types.ts                   # TypeScript interfaces
│   └── utils.ts
└── prisma/
    ├── schema.prisma              # Schema do banco
    └── seed.ts                    # Dados iniciais
```

#### **Telas Principais:**

1. **Dashboard** - Visão geral dos painéis
2. **Equipment List** - Lista paginada de equipamentos
3. **Equipment Detail** - Histórico completo de um painel
4. **Real-time Monitoring** - Status ao vivo dos painéis
5. **Firmware Updates** - Gestão de atualizações

---

### **🎯 Fase 2: Matrix Reescrito (2-3 meses)**

#### **Backend APIs (Node.js + TypeScript)**

```
matrix-api/
├── src/
│   ├── controllers/
│   │   ├── equipment.controller.ts
│   │   ├── monitoring.controller.ts
│   │   └── firmware.controller.ts
│   ├── services/
│   │   ├── discovery.service.ts    # UDP broadcast
│   │   ├── firmware.service.ts     # TFTP updates
│   │   └── monitoring.service.ts   # Status monitoring
│   ├── models/
│   │   └── prisma/                 # Prisma client
│   ├── routes/
│   │   └── api/
│   └── utils/
├── prisma/
│   ├── migrations/
│   └── schema.prisma
└── docker-compose.yml
```

#### **Matrix Agent (Reescrever serviços on-premise)**

```typescript
// Substitui Matrix Service + WatchDog
class MatrixAgent {
  async discoverPanels(): Promise<Panel[]> {
    // UDP broadcast para descobrir painéis
  }

  async updateFirmware(panelId: string, firmwareUrl: string): Promise<void> {
    // TFTP para atualizar firmware
  }

  async syncWithCloud(): Promise<void> {
    // HTTP calls para API na cloud
  }

  async startMonitoring(): Promise<void> {
    // Loop de monitoramento contínuo
  }
}
```

---

### **🎯 Fase 3: PCP Sistema (2-3 meses)**

#### **Funcionalidades:**

- 📋 **Ordens de Produção** - Planejamento de lotes
- 🏭 **Controle de Montagem** - Registro em tempo real
- ✅ **Quality Control** - Checklist digital
- 📊 **Dashboard PCP** - Métricas de produção
- 🛒 **Gestão de Compras** - Componentes e fornecedores

#### **Telas Específicas:**

```
/pcp/
├── dashboard/              # Métricas de produção
├── orders/                 # Ordens de produção
├── production/             # Linha de montagem
├── quality/                # Controle de qualidade
├── inventory/              # Estoque de componentes
└── purchases/              # Compras e fornecedores
```

---

### **🎯 Fase 4: Manutenção (2 meses)**

- 🔧 Ordens de Serviço
- 📝 Diagnósticos
- 📊 Dashboard de Manutenção

### **🎯 Fase 5: Financeiro/Vendas (3-4 meses)**

- 💰 Controle Financeiro
- 👥 CRM
- 📈 Relatórios Executivos

---

## 🚀 Setup Inicial - Protótipo

### **1. Setup Repositório (Bitbucket)**

```bash
# Criar projeto no Bitbucket
# ecxus-ecosystem/matrix-prototype

git clone https://bitbucket.org/ecxus/matrix-prototype.git
cd matrix-prototype

# Inicializar Next.js
npx create-next-app@latest . --typescript --tailwind --app

# Setup inicial
git add .
git commit -m "MATRIX-001: Initial Next.js setup"
git push origin main
```

### **2. Jira Project Setup**

```
Project: ECXUS Ecosystem (ECO)
Epics:
├── ECO-1: Matrix Web Migration
├── ECO-2: Matrix Backend Rewrite
├── ECO-3: PCP System
├── ECO-4: Maintenance System
└── ECO-5: Financial/CRM System

Components:
├── Frontend (Next.js)
├── Backend APIs (Node.js)
├── Database (PostgreSQL)
├── Matrix Agent (On-premise)
└── Infrastructure (AWS)
```

### **2. Configurar Prisma + PostgreSQL**

```bash
# Docker Compose para desenvolvimento
cat > docker-compose.yml << EOF
version: '3.8'
services:
  postgres:
    image: postgres:15
    environment:
      POSTGRES_DB: matrix_dev
      POSTGRES_USER: postgres
      POSTGRES_PASSWORD: postgres
    ports:
      - "5432:5432"
    volumes:
      - postgres_data:/var/lib/postgresql/data

  redis:
    image: redis:7-alpine
    ports:
      - "6379:6379"

volumes:
  postgres_data:
EOF

# Inicializar Prisma
npx prisma init
```

### **3. Schema Prisma Inicial**

```prisma
// prisma/schema.prisma
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

model Equipment {
  id                String    @id @default(cuid())
  macAddress        String    @unique @map("mac_address")
  serialNumber      String?   @map("serial_number")
  modelId           Int       @map("model_id")
  currentStatus     String    @map("current_status")
  manufactureDate   DateTime? @map("manufacture_date")
  qualityApprovalDate DateTime? @map("quality_approval_date")
  currentClientId   Int?      @map("current_client_id")
  currentLocation   String?   @map("current_location")
  warrantyExpiration DateTime? @map("warranty_expiration")
  createdAt         DateTime  @default(now()) @map("created_at")
  updatedAt         DateTime  @updatedAt @map("updated_at")

  model             Model     @relation(fields: [modelId], references: [id])
  client            Client?   @relation(fields: [currentClientId], references: [id])
  statusHistory     EquipmentStatusHistory[]
  monitoringData    PanelMonitoring[]

  @@map("equipment")
}

model Model {
  id          Int         @id @default(autoincrement())
  name        String
  description String?
  category    String
  isActive    Boolean     @default(true) @map("is_active")

  equipment   Equipment[]

  @@map("models")
}

model Client {
  id            Int         @id @default(autoincrement())
  companyName   String      @map("company_name")
  contactPerson String?     @map("contact_person")
  email         String?
  phone         String?
  address       String?
  isActive      Boolean     @default(true) @map("is_active")
  createdAt     DateTime    @default(now()) @map("created_at")

  equipment     Equipment[]

  @@map("clients")
}

model EquipmentStatusHistory {
  id          String    @id @default(cuid())
  equipmentId String    @map("equipment_id")
  fromStatus  String?   @map("from_status")
  toStatus    String    @map("to_status")
  changedAt   DateTime  @default(now()) @map("changed_at")
  changedBy   String?   @map("changed_by")
  location    String?
  notes       String?

  equipment   Equipment @relation(fields: [equipmentId], references: [id])

  @@map("equipment_status_history")
}

model PanelMonitoring {
  id               String    @id @default(cuid())
  equipmentId      String    @map("equipment_id")
  clientId         Int       @map("client_id")
  ipAddress        String?   @map("ip_address")
  lastSeen         DateTime? @map("last_seen")
  firmwareVersion  String?   @map("firmware_version")
  status           String
  responseTimeMs   Int?      @map("response_time_ms")
  createdAt        DateTime  @default(now()) @map("created_at")

  equipment        Equipment @relation(fields: [equipmentId], references: [id])

  @@map("panel_monitoring")
}
```

---

## 💻 Código Exemplo - Dashboard

```tsx
// app/dashboard/page.tsx
import { EquipmentCard } from "@/components/EquipmentCard";
import { StatusChart } from "@/components/StatusChart";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function DashboardPage() {
  return (
    <div className="p-6 space-y-6">
      {/* Métricas Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">
              Total Equipamentos
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1,234</div>
            <p className="text-xs text-muted-foreground">+20 este mês</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Online</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">1,180</div>
            <p className="text-xs text-muted-foreground">95.6% uptime</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Manutenção</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">12</div>
            <p className="text-xs text-muted-foreground">3 urgentes</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">
              Produzidos Hoje
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">18</div>
            <p className="text-xs text-muted-foreground">Meta: 20/dia</p>
          </CardContent>
        </Card>
      </div>

      {/* Status Chart */}
      <Card>
        <CardHeader>
          <CardTitle>Status dos Equipamentos</CardTitle>
        </CardHeader>
        <CardContent>
          <StatusChart />
        </CardContent>
      </Card>

      {/* Equipamentos Recentes */}
      <Card>
        <CardHeader>
          <CardTitle>Equipamentos Recentes</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <EquipmentCard
              macAddress="AB:CD:EF:11:22:33"
              model="Central Hotel Plus"
              status="online"
              client="Hotel Copacabana"
              lastSeen="2 min atrás"
            />
            {/* Mais equipamentos... */}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
```

---

**🚀 Próximos Passos Imediatos:**

1. **Aprovar esta stack** e arquitetura
2. **Setup do projeto protótipo** Next.js
3. **Criar algumas telas mockadas** para validar com usuários
4. **Definir APIs específicas** que o Matrix precisará

O que acham desta abordagem moderna? Querem que eu detalhe alguma parte específica ou comece com o setup do protótipo?
