/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "standalone",
  
  // Configuração do webpack para sql.js
  webpack: (config, { isServer }) => {
    // Configuração específica para sql.js no servidor
    if (isServer) {
      // Configurar resolução de módulos para sql.js
      config.resolve = config.resolve || {};
      config.resolve.fallback = {
        ...config.resolve.fallback,
        fs: false,
        path: false,
        crypto: false,
      };
    }
    
    // Configurar carregamento de arquivos WASM
    config.module.rules.push({
      test: /\.wasm$/,
      type: 'asset/resource',
    });
    
    return config;
  },
  
  // Headers para permitir carregamento de WASM
  async headers() {
    return [
      {
        source: '/sql-wasm.wasm',
        headers: [
          {
            key: 'Content-Type',
            value: 'application/wasm',
          },
          {
            key: 'Cross-Origin-Embedder-Policy',
            value: 'require-corp',
          },
          {
            key: 'Cross-Origin-Opener-Policy',
            value: 'same-origin',
          },
        ],
      },
    ];
  },
  
  // Configurações de produção
  productionBrowserSourceMaps: false,
  
  // Configurações para deploy no Azure
  trailingSlash: false,
};

export default nextConfig;