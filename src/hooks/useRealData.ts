import { useState, useEffect } from 'react';
import { Cliente, Unidade, Suite } from '@/types';

// Interfaces dos dados originais (baseado na estrutura dos arquivos)
interface ClienteOriginal {
  id: number;
  nome: string;
  telefone: string;
  endereco: string;
  identificacao: string;
  descricao: string;
}

interface EstabelecimentoOriginal {
  id: number;
  clienteId: number;
  nome: string;
  telefone: string;
  endereco: string;
  cliente: ClienteOriginal;
  fullName: string;
  ativo: boolean;
}

interface SuiteOriginal {
  id: number;
  estabelecimentoId: number;
  numero: string;
  ativo?: boolean;
  dataCriacao?: string;
  ultimaAlteracao?: string;
}

export function useRealData() {
  const [clientes, setClientes] = useState<Cliente[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadRealData = async () => {
      try {
        setLoading(true);
        setError(null);

        // Simular delay realista
        await new Promise(resolve => setTimeout(resolve, 1000));

        // Carregar dados dos arquivos
        const [clientesResponse, estabelecimentosResponse] = await Promise.all([
          fetch('/api/clientes'),
          fetch('/api/estabelecimentos')
        ]);

        if (!clientesResponse.ok || !estabelecimentosResponse.ok) {
          throw new Error('Erro ao carregar dados básicos');
        }

        const clientesOriginais: ClienteOriginal[] = await clientesResponse.json();
        const estabelecimentosOriginais: EstabelecimentoOriginal[] = await estabelecimentosResponse.json();
        
        // Tentar carregar suítes, mas não falhar se não conseguir
        let suitesOriginais: SuiteOriginal[] = [];
        try {
          const suitesResponse = await fetch('/api/suites');
          if (suitesResponse.ok) {
            suitesOriginais = await suitesResponse.json();
            console.log('Suítes carregadas com sucesso:', suitesOriginais.length);
          } else {
            console.warn('Falha ao carregar suítes, continuando sem elas');
          }
        } catch (suitesError) {
          console.warn('Erro ao carregar suítes:', suitesError);
        }

        // Transformar dados para a estrutura do Matrix
        const clientesTransformados = transformarDados(
          clientesOriginais, 
          estabelecimentosOriginais,
          suitesOriginais
        );
        
        setClientes(clientesTransformados);
      } catch (err) {
        console.error('Erro ao carregar dados:', err);
        setError('Erro ao carregar dados do sistema');
        
        // Fallback para dados mockados em caso de erro
        setClientes(getDadosMockados());
      } finally {
        setLoading(false);
      }
    };

    loadRealData();
  }, []);

  return { clientes, loading, error };
}

function transformarDados(
  clientesOriginais: ClienteOriginal[], 
  estabelecimentosOriginais: EstabelecimentoOriginal[],
  suitesOriginais: SuiteOriginal[]
): Cliente[] {
  const clientesMap = new Map<number, Cliente>();

  // Processar clientes únicos
  clientesOriginais.forEach(clienteOriginal => {
    if (!clientesMap.has(clienteOriginal.id)) {
      const cliente: Cliente = {
        id: clienteOriginal.id.toString(),
        nome: clienteOriginal.nome,
        identificacao: clienteOriginal.identificacao || 'Não informado',
        telefone: clienteOriginal.telefone || 'Não informado',
        email: `contato@${clienteOriginal.nome.toLowerCase().replace(/\s+/g, '')}.com.br`,
        endereco: clienteOriginal.endereco || 'Endereço não informado',
        unidades: []
      };
      clientesMap.set(clienteOriginal.id, cliente);
    }
  });

  // Mapa de unidades para adicionar suítes posteriormente
  const unidadesMap = new Map<number, Unidade>();

  // Processar estabelecimentos como unidades
  estabelecimentosOriginais.forEach(estabelecimento => {
    const cliente = clientesMap.get(estabelecimento.clienteId);
    if (cliente && estabelecimento.ativo) {
      // Extrair informações do endereço
      const enderecoParts = estabelecimento.endereco.split('-');
      const rua = enderecoParts[0]?.trim() || 'Rua não informada';
      const resto = enderecoParts.slice(1).join('-').trim();
      
      // Tentar extrair cidade e estado do fullName
      const nomePartes = estabelecimento.fullName.split(' - ');
      const estado = nomePartes[1] || 'Estado não informado';
      const cidade = nomePartes[2] || 'Cidade não informada';

      const unidade: Unidade = {
        id: estabelecimento.id.toString(),
        clienteId: cliente.id,
        nome: estabelecimento.nome,
        endereco: {
          rua: rua,
          numero: 'S/N',
          bairro: resto || 'Bairro não informado',
          cidade: cidade,
          estado: estado,
          cep: '00000-000'
        },
        suites: []
      };

      cliente.unidades.push(unidade);
      unidadesMap.set(estabelecimento.id, unidade);
    }
  });

  // Processar suítes e associar às unidades
  console.log('Processando', suitesOriginais.length, 'suítes...');
  let suitesAssociadas = 0;
  
  suitesOriginais.forEach(suiteOriginal => {
    const unidade = unidadesMap.get(suiteOriginal.estabelecimentoId);
    if (unidade && (suiteOriginal.ativo !== false)) { // Incluir se ativo for true ou undefined
      const suite: Suite = {
        id: suiteOriginal.id.toString(),
        unidadeId: unidade.id,
        numero: suiteOriginal.numero || 'S/N',
        tipoSuite: {
          id: '1',
          nome: 'Standard',
          descricao: 'Suíte padrão'
        },
        equipamentos: [] // Equipamentos serão preenchidos posteriormente se necessário
      };

      unidade.suites.push(suite);
      suitesAssociadas++;
    }
  });
  
  console.log('Suítes associadas com sucesso:', suitesAssociadas);
  
  // Log de resumo
  const clientesFinais = Array.from(clientesMap.values()).filter(cliente => cliente.unidades.length > 0);
  const totalSuites = clientesFinais.reduce((total, cliente) => 
    total + cliente.unidades.reduce((subTotal, unidade) => subTotal + unidade.suites.length, 0), 0
  );
  console.log('Resumo final - Clientes:', clientesFinais.length, 'Total de suítes:', totalSuites);

  return Array.from(clientesMap.values()).filter(cliente => cliente.unidades.length > 0);
}

function getDadosMockados(): Cliente[] {
  return [
    {
      id: '1',
      nome: 'Grupo Getan',
      identificacao: '00004',
      telefone: '(62) 3288-1371',
      email: 'contato@grupogetan.com.br',
      endereco: 'R. 11-A, 20 - Jardim Helvecia, Aparecida de Goiânia - GO',
      unidades: [
        {
          id: '1',
          clienteId: '1',
          nome: 'Getan Goiânia Centro',
          endereco: {
            rua: 'Av. Goiás',
            numero: '1500',
            bairro: 'Centro',
            cidade: 'Goiânia',
            estado: 'GO',
            cep: '74023-010'
          },
          suites: [
            {
              id: '1',
              unidadeId: '1',
              numero: '101',
              tipoSuite: {
                id: '1',
                nome: 'Standard',
                descricao: 'Suíte padrão'
              },
              equipamentos: []
            },
            {
              id: '2',
              unidadeId: '1',
              numero: '102',
              tipoSuite: {
                id: '2',
                nome: 'Luxo',
                descricao: 'Suíte de luxo'
              },
              equipamentos: []
            }
          ]
        },
        {
          id: '2',
          clienteId: '1',
          nome: 'Getan Aparecida Norte',
          endereco: {
            rua: 'Av. Independência',
            numero: '800',
            bairro: 'Centro',
            cidade: 'Aparecida de Goiânia',
            estado: 'GO',
            cep: '74905-100'
          },
          suites: [
            {
              id: '3',
              unidadeId: '2',
              numero: '201',
              tipoSuite: {
                id: '1',
                nome: 'Standard',
                descricao: 'Suíte padrão'
              },
              equipamentos: []
            }
          ]
        }
      ]
    },
    {
      id: '2',
      nome: 'Rede Passion',
      identificacao: 'Passion001',
      telefone: '(62) 3321-4567',
      email: 'contato@redepassion.com.br',
      endereco: 'Av. T-4, 300 - Setor Oeste, Goiânia - GO',
      unidades: [
        {
          id: '3',
          clienteId: '2',
          nome: 'Passion Setor Oeste',
          endereco: {
            rua: 'Av. T-4',
            numero: '300',
            bairro: 'Setor Oeste',
            cidade: 'Goiânia',
            estado: 'GO',
            cep: '74120-070'
          },
          suites: [
            {
              id: '4',
              unidadeId: '3',
              numero: '301',
              tipoSuite: {
                id: '3',
                nome: 'Presidencial',
                descricao: 'Suíte presidencial'
              },
              equipamentos: []
            }
          ]
        }
      ]
    },
    {
      id: '3',
      nome: 'Hotel Executive',
      identificacao: 'Executive001',
      telefone: '(62) 3234-5678',
      email: 'reservas@hotelexecutive.com.br',
      endereco: 'Rua 3, 150 - Centro, Goiânia - GO',
      unidades: [
        {
          id: '4',
          clienteId: '3',
          nome: 'Executive Centro',
          endereco: {
            rua: 'Rua 3',
            numero: '150',
            bairro: 'Centro',
            cidade: 'Goiânia',
            estado: 'GO',
            cep: '74023-030'
          },
          suites: [
            {
              id: '5',
              unidadeId: '4',
              numero: '401',
              tipoSuite: {
                id: '1',
                nome: 'Standard',
                descricao: 'Suíte padrão'
              },
              equipamentos: []
            },
            {
              id: '6',
              unidadeId: '4',
              numero: '402',
              tipoSuite: {
                id: '2',
                nome: 'Luxo',
                descricao: 'Suíte de luxo'
              },
              equipamentos: []
            }
          ]
        }
      ]
    }
  ];
}
