import type { Config } from 'tailwindcss'
const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  corePlugins: { preflight: false },
  theme: { extend: { colors: { pink: '#F5A5A5', lpink: '#F9DADA', cream: '#FFF0D9', bur: '#800D13', deep: '#65080E', brown: '#451616', gold: '#C8A34D' } } },
  plugins: [],
}
export default config
