import { NextResponse } from 'next/server';
import { query } from '@/lib/database';

export async function GET() {
  try {
    // Query direta para buscar estabelecimentos com dados do cliente
    const estabelecimentos = await query(`
      SELECT 
        e.id,
        e.cliente_id as clienteId,
        e.nome,
        e.telefone,
        e.endereco,
        e.ativo,
        e.full_name as fullName,
        e.service_token as serviceToken,
        c.id as 'cliente.id',
        c.nome as 'cliente.nome',
        c.descricao as 'cliente.descricao',
        c.telefone as 'cliente.telefone',
        c.endereco as 'cliente.endereco',
        c.identificacao as 'cliente.identificacao'
      FROM estabelecimentos e
      JOIN clientes c ON e.cliente_id = c.id
      WHERE e.ativo = 1
      ORDER BY c.nome, e.nome
    `);

    // Transformar os dados para o formato esperado
    const estabelecimentosFormatados = estabelecimentos.map((est: any) => ({
      id: est.id,
      clienteId: est.clienteId,
      nome: est.nome,
      telefone: est.telefone,
      endereco: est.endereco,
      ativo: est.ativo === 1,
      fullName: est.fullName,
      serviceToken: est.serviceToken,
      cliente: {
        id: est['cliente.id'],
        nome: est['cliente.nome'],
        descricao: est['cliente.descricao'],
        telefone: est['cliente.telefone'],
        endereco: est['cliente.endereco'],
        identificacao: est['cliente.identificacao']
      }
    }));

    console.log('Estabelecimentos carregados do SQLite:', estabelecimentosFormatados.length);
    return NextResponse.json(estabelecimentosFormatados);
  } catch (error) {
    console.error('Erro ao carregar estabelecimentos do SQLite:', error);
    return NextResponse.json(
      { 
        error: 'Erro ao carregar dados de estabelecimentos',
        details: error instanceof Error ? error.message : 'Erro desconhecido'
      },
      { status: 500 }
    );
  }
}
