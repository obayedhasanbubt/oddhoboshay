/** Static export: the build output in ./out can be served by any static host. */
const nextConfig = {
  output: 'export',
  // /about -> out/about/index.html, which any static host can serve
  trailingSlash: true,
  // do not generate AGENTS.md / CLAUDE.md on `next dev`
  agentRules: false,
};
export default nextConfig;
