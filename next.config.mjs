/** Static export: the build output in ./out can be served by any static host. */
const nextConfig = {
  output: 'export',
  // do not generate AGENTS.md / CLAUDE.md on `next dev`
  agentRules: false,
};
export default nextConfig;
