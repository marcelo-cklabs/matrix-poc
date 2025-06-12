import { useState, useEffect } from 'react';
import { Cliente, Unidade } from '../types';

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
          throw new Error('Erro ao carregar dados');
        }

        const clientesOriginais: ClienteOriginal[] = await clientesResponse.json();
        const estabelecimentosOriginais: EstabelecimentoOriginal[] = await estabelecimentosResponse.json();

        // Transformar dados para a estrutura do Matrix
        const clientesTransformados = transformarDados(clientesOriginais, estabelecimentosOriginais);
        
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
  estabelecimentosOriginais: EstabelecimentoOriginal[]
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
    }
  });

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
          suites: []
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
          suites: []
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
          suites: []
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
          suites: []
        }
      ]
    }
  ];
}
