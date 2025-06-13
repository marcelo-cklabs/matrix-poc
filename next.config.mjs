const nextConfig = {
  output: "standalone",
  env: {
    PORT: process.env.PORT || "3000",
  },
};

export default nextConfig;
