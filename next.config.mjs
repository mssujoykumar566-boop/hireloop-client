/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  reactCompiler: true,
  serverExternalPackages: ["@better-auth/mongo-adapter"],

};

export default nextConfig;
