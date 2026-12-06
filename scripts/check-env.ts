// Valida as variáveis obrigatórias do .env antes de subir o sistema.
// Uso: npm run check-env
const REQUIRED = [
  'OP_SERVICE_ACCOUNT_TOKEN',
  'OP_VAULT_NAME',
  'DATABASE_URL',
  'REDIS_URL',
  'LLM_BASE_URL',
  'LLM_MODEL',
  'LLM_API_KEY',
] as const;

const missing = REQUIRED.filter((key) => !process.env[key]);

if (missing.length > 0) {
  console.error('Variáveis obrigatórias ausentes no .env:');
  for (const key of missing) console.error(`  - ${key}`);
  console.error('Veja .env.example e docs/SETUP.md.');
  process.exit(1);
}

console.log('OK — variáveis obrigatórias presentes.');
