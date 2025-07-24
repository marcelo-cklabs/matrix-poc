/** @type {import('next').NextConfig} */
const nextConfig = {
  // Output standalone para Docker
  output: "standalone",
  
  // Configurações de produção
  productionBrowserSourceMaps: false,
  
  // Configurações para deploy
  trailingSlash: false,
  
  // Optimizações
  poweredByHeader: false,
  generateEtags: false,
  
  // Compressão
  compress: true,
  
  // CORREÇÃO: Mover outputFileTracingRoot para fora de experimental
  outputFileTracingRoot: process.cwd(),
  
  // Configuração experimental para melhor performance
  experimental: {
    optimizePackageImports: ['lucide-react', 'recharts'],
  },

  // CORREÇÃO: Converter PORT para string
  env: {
    PORT: String(process.env.PORT || 3000),
    HOSTNAME: process.env.HOSTNAME || '0.0.0.0',
    NEXT_PUBLIC_APP_NAME: process.env.NEXT_PUBLIC_APP_NAME || "Matrix",
    NEXT_PUBLIC_APP_VERSION: process.env.NEXT_PUBLIC_APP_VERSION || "1.0.0",
  },

  // Configurações de imagem para otimização
  images: {
    unoptimized: false,
    domains: [],
  },
};

export default nextConfig;
