// src/app/api/health/route.ts
import { NextResponse } from 'next/server';
import { getDatabaseInfo, diagnosticDatabase } from '@/lib/database';

export async function GET() {
  try {
    // Verificações básicas de saúde da aplicação
    const healthCheck = {
      status: 'ok',
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
      environment: process.env.NODE_ENV || 'development',
      version: process.env.NEXT_PUBLIC_APP_VERSION || '1.0.0',
      memory: {
        used: Math.round(process.memoryUsage().heapUsed / 1024 / 1024),
        total: Math.round(process.memoryUsage().heapTotal / 1024 / 1024),
        external: Math.round(process.memoryUsage().external / 1024 / 1024),
      },
      system: {
        platform: process.platform,
        arch: process.arch,
        nodeVersion: process.version,
      }
    };

    // Verificar banco de dados
    let databaseHealth = null;
    try {
      const dbInfo = await getDatabaseInfo();
      const dbDiagnostic = await diagnosticDatabase();
      
      databaseHealth = {
        type: dbInfo.type,
        platform: dbInfo.platform,
        nodeEnv: dbInfo.nodeEnv,
        connected: dbDiagnostic,
        status: dbDiagnostic ? 'healthy' : 'unhealthy'
      };
      
      // Se o banco estiver com problemas, marcar health check como degraded
      if (!dbDiagnostic) {
        healthCheck.status = 'degraded';
      }
    } catch (error) {
      console.error('Database health check failed:', error);
      databaseHealth = {
        status: 'error',
        error: error instanceof Error ? error.message : 'Unknown database error'
      };
      healthCheck.status = 'degraded';
    }

    const response = {
      ...healthCheck,
      database: databaseHealth
    };

    const statusCode = healthCheck.status === 'ok' ? 200 : 503;
    return NextResponse.json(response, { status: statusCode });
    
  } catch (error) {
    console.error('Health check failed:', error);
    
    return NextResponse.json(
      {
        status: 'error',
        timestamp: new Date().toISOString(),
        error: 'Health check failed',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}