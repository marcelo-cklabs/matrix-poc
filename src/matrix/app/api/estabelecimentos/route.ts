import { NextResponse } from 'next/server';
import { readFileSync } from 'fs';
import { join } from 'path';

export async function GET() {
  try {
    // Caminho para o arquivo de dados
    const dataPath = join(process.cwd(), '..', '..', '..', 'data', 'estabelecimentos.json');
    
    // Ler o arquivo
    const fileContent = readFileSync(dataPath, 'utf8');
    const estabelecimentos = JSON.parse(fileContent);

    return NextResponse.json(estabelecimentos);
  } catch (error) {
    console.error('Erro ao ler arquivo de estabelecimentos:', error);
    return NextResponse.json(
      { error: 'Erro ao carregar dados de estabelecimentos' },
      { status: 500 }
    );
  }
}
