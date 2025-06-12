import { NextResponse } from 'next/server';
import { readFileSync } from 'fs';
import { join } from 'path';

export async function GET() {
  try {
    // Caminho para o arquivo de dados
    const dataPath = join(process.cwd(), '..', '..', '..', 'data', 'clientes.json');
    
    // Ler o arquivo
    const fileContent = readFileSync(dataPath, 'utf8');
    const clientes = JSON.parse(fileContent);

    return NextResponse.json(clientes);
  } catch (error) {
    console.error('Erro ao ler arquivo de clientes:', error);
    return NextResponse.json(
      { error: 'Erro ao carregar dados de clientes' },
      { status: 500 }
    );
  }
}
