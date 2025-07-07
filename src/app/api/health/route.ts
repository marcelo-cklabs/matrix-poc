import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json({
    status: 'ok',
    message: 'API básica funcionando',
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV
  });
}
