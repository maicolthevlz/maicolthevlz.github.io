// Genera src/app/data/tech-icons.ts con los trazados SVG de Simple Icons (CC0).
// Uso: node scripts/make-tech-icons.mjs
import { writeFileSync } from 'node:fs';
import * as si from 'simple-icons';

const MAP = {
  angular: 'siAngular',
  typescript: 'siTypescript',
  javascript: 'siJavascript',
  html: 'siHtml5',
  sass: 'siSass',
  ionic: 'siIonic',
  capacitor: 'siCapacitor',
  kotlin: 'siKotlin',
  compose: 'siJetpackcompose',
  android: 'siAndroid',
  react: 'siReact',
  dotnet: 'siDotnet',
  postgresql: 'siPostgresql',
  sqlite: 'siSqlite',
  supabase: 'siSupabase',
  git: 'siGit',
  github: 'siGithub',
  gitlab: 'siGitlab',
  vitest: 'siVitest',
  androidstudio: 'siAndroidstudio',
  fastapi: 'siFastapi',
  java: 'siOpenjdk',
  vite: 'siVite',
};

let out = '/* Logos de Simple Icons (CC0, simpleicons.org). Generado por scripts/make-tech-icons.mjs. */\n';
out += 'export const TECH_ICONS: Record<string, string> = {\n';
for (const [key, name] of Object.entries(MAP)) {
  if (!si[name]) throw new Error(`Simple Icons no tiene ${name}`);
  out += `  ${JSON.stringify(key)}: ${JSON.stringify(si[name].path)},\n`;
}
out += '};\n';
writeFileSync('src/app/data/tech-icons.ts', out);
console.log('src/app/data/tech-icons.ts', Object.keys(MAP).length, 'logos');
