import { OnePassword } from '@1password/sdk';

// Serviço de segredos — ÚNICA porta de entrada para credenciais no sistema.
// Lê e atualiza itens no Vault exclusivo do projeto via SDK oficial do 1Password.
// Nenhum outro pacote lê tokens diretamente do ambiente.
//
// Requer:
//   OP_SERVICE_ACCOUNT_TOKEN — token do Service Account (via .env)
//   OP_VAULT_NAME            — nome do Vault exclusivo (ex.: dark-novelinhas-engine)
export interface SecretItem {
  id: string;
  title: string;
  fields: Record<string, string>;
}

export class OnePasswordSecrets {
  private client: OnePassword | null = null;
  private readonly vaultName: string;

  constructor() {
    const token = process.env.OP_SERVICE_ACCOUNT_TOKEN;
    this.vaultName = process.env.OP_VAULT_NAME ?? 'dark-novelinhas-engine';
    if (!token) {
      throw new Error('OP_SERVICE_ACCOUNT_TOKEN não configurado — veja docs/SETUP.md');
    }
    this.client = new OnePassword({ serviceAccountToken: token });
  }

  /** Lê um item do Vault pelo título (ex.: "novelinhas-youtube"). */
  async getItem(title: string): Promise<SecretItem> {
    if (!this.client) throw new Error('1Password não inicializado');
    const item = await this.client.items.get(this.vaultName, title);
    const fields: Record<string, string> = {};
    for (const field of item.fields ?? []) {
      if (field.label && field.value) fields[field.label] = field.value;
    }
    return { id: item.id, title: item.title, fields };
  }

  /** Lê um campo específico de um item (ex.: access_token, refresh_token). */
  async getField(itemTitle: string, fieldLabel: string): Promise<string> {
    const item = await this.getItem(itemTitle);
    const value = item.fields[fieldLabel];
    if (!value) throw new Error(`Campo "${fieldLabel}" não encontrado no item "${itemTitle}"`);
    return value;
  }

  /**
   * Atualiza (rotação) um campo de um item — usado para gravar refresh tokens
   * renovados de volta no Vault, sem tocar no banco.
   * TODO: confirmar a chamada exata de update na versão instalada do SDK
   * (@1password/sdk) e ajustar este método na Etapa 3.
   */
  async updateField(itemTitle: string, fieldLabel: string, value: string): Promise<void> {
    if (!this.client) throw new Error('1Password não inicializado');
    const item = await this.getItem(itemTitle);
    await this.client.items.put(this.vaultName, {
      ...item,
      fields: (item as unknown as { fields: Array<{ label: string; value: string }> }).fields.map(
        (f) => (f.label === fieldLabel ? { ...f, value } : f),
      ),
    });
  }

  /** Lista os títulos dos itens do Vault (sem expor valores). */
  async listItemTitles(): Promise<string[]> {
    if (!this.client) throw new Error('1Password não inicializado');
    const items = await this.client.items.list(this.vaultName);
    return items.map((i) => i.title);
  }
}
