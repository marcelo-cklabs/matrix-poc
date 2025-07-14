/** @type {import('next').NextConfig} */
const nextConfig = {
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
  
  // Configuração experimental para melhor performance
  experimental: {
    optimizePackageImports: ['lucide-react', 'recharts']
  }
};

export default nextConfig;