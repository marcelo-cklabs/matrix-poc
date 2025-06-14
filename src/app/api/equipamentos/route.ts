import { NextResponse } from 'next/server';
import { query } from '@/lib/database';

export async function GET() {
  try {
    // Query para buscar equipamentos com informações de tipo
    const equipamentos = await query(`
      SELECT 
        e.id,
        e.nome as codigo,
        te.descricao as tipoEquipamento,
        m.descricao as modelo,
        f.descricao as firmware,
        e.mac_address as macAddress,
        COALESCE(e.funcao_ar, '') || ' ' || COALESCE(e.funcao_tv, '') as funcoes,
        e.tcp_ip as tvTe,
        '' as canaisTv,
        e.nome as nomes,
        '' as cenario,
        e.livre,
        es.id as estabelecimentoId,
        es.nome as estabelecimentoNome
      FROM equipamentos e
      LEFT JOIN tipos_equipamento te ON e.tipo_equipamento_id = te.id
      LEFT JOIN modelos m ON e.modelo_id = m.id
      LEFT JOIN firmwares f ON e.firmware_id = f.id
      LEFT JOIN estabelecimentos es ON e.estabelecimento_id = es.id
      ORDER BY e.nome
    `);

    // Buscar associações com suítes
    const associacoes = await query(`
      SELECT 
        es.equipamento_id,
        es.suite_id
      FROM equipamento_suite es
    `);

    // Mapear associações
    const associacoesMap = new Map();
    associacoes.forEach((assoc: any) => {
      associacoesMap.set(assoc.equipamento_id, assoc.suite_id);
    });

    // Formatar equipamentos
    const equipamentosFormatados = equipamentos.map((eq: any) => ({
      id: eq.id.toString(),
      codigo: eq.codigo || `EQ${eq.id}`,
      tipoEquipamento: eq.tipoEquipamento || 'Não informado',
      modelo: eq.modelo || 'Não informado',
      firmware: eq.firmware || 'Não informado',
      macAddress: eq.macAddress || '00:00:00:00:00:00',
      funcoes: eq.funcoes?.trim() || 'Não informado',
      tvTe: eq.tvTe || 'Não informado',
      canaisTv: eq.canaisTv || 'Não informado',
      nomes: eq.nomes || eq.codigo || `EQ${eq.id}`,
      cenario: eq.cenario || 'Padrão',
      suiteId: associacoesMap.has(eq.id) ? associacoesMap.get(eq.id).toString() : undefined
    }));

    console.log('Equipamentos carregados do SQLite:', equipamentosFormatados.length);
    return NextResponse.json(equipamentosFormatados);
  } catch (error) {
    console.error('Erro ao carregar equipamentos do SQLite:', error);
    return NextResponse.json(
      { 
        error: 'Erro ao carregar dados de equipamentos',
        details: error instanceof Error ? error.message : 'Erro desconhecido'
      },
      { status: 500 }
    );
  }
}
