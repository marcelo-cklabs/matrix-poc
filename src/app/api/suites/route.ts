import { NextResponse } from 'next/server';
import { readFileSync, existsSync } from 'fs';
import { join } from 'path';

export async function GET() {
  try {
    // Caminho para o arquivo de dados (relativo à raiz do projeto)
    const dataPath = join(process.cwd(), 'public', 'data', 'suites.json');
    
    // Debug: verificar se o arquivo existe
    console.log('Tentando ler arquivo:', dataPath);
    console.log('Arquivo existe:', existsSync(dataPath));
    console.log('Diretório atual (process.cwd()):', process.cwd());
    
    if (!existsSync(dataPath)) {
      console.error('Arquivo não encontrado:', dataPath);
      return NextResponse.json(
        { error: 'Arquivo de dados não encontrado', path: dataPath },
        { status: 404 }
      );
    }
    
    // Ler o arquivo
    const fileContent = readFileSync(dataPath, 'utf8');
    const suites = JSON.parse(fileContent);

    console.log('Suítes carregadas com sucesso:', suites.length);
    return NextResponse.json(suites);
  } catch (error) {
    console.error('Erro ao ler arquivo de suítes:', error);
    return NextResponse.json(
      { 
        error: 'Erro ao carregar dados de suítes',
        details: error instanceof Error ? error.message : 'Erro desconhecido',
        cwd: process.cwd()
      },
      { status: 500 }
    );
  }
}
