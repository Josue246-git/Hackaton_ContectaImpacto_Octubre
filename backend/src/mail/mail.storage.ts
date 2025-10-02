import { writeFile, readFile } from 'fs/promises'
import { join } from 'path'
import type { OAuthTokens, OAuthCredentials, WatchState, MailFilter } from './mail.model'

// Re-export types for backward compatibility
export type { OAuthTokens, OAuthCredentials, WatchState, MailFilter }

const STORAGE_DIR = join(__dirname, '../../data')

async function saveJson<T>(filename: string, data: T): Promise<void> {
  const filePath = join(STORAGE_DIR, filename)
  await writeFile(filePath, JSON.stringify(data, null, 2))
}

async function loadJson<T>(filename: string): Promise<T | null> {
  const filePath = join(STORAGE_DIR, filename)
  try {
    const data = await readFile(filePath, 'utf-8')
    return JSON.parse(data) as T
  } catch (error) {
    return null
  }
}

async function saveText(filename: string, content: string): Promise<void> {
  const filePath = join(STORAGE_DIR, filename)
  await writeFile(filePath, content, 'utf-8')
}

async function loadText(filename: string): Promise<string | null> {
  const filePath = join(STORAGE_DIR, filename)
  try {
    return await readFile(filePath, 'utf-8')
  } catch (error) {
    return null
  }
}

// Webhook URL storage
export async function saveWebhookUrl(url: string): Promise<void> {
  await saveJson('custom-webhook.json', { url })
}

export async function getWebhookUrl(): Promise<string | null> {
  const data = await loadJson<{ url: string }>('custom-webhook.json')
  return data?.url || null
}

// History ID storage
export async function saveLastKnownHistoryId(historyId: string): Promise<void> {
  await saveText('last-known-history-id.txt', String(historyId))
}

export async function loadLastKnownHistoryId(): Promise<string | null> {
  return await loadText('last-known-history-id.txt')
}

const FILTERS_FILENAME = 'mail-filters.json'
const DEFAULT_TEMPLATE_FILENAME = 'default-template.json'

export async function getMailFilters(): Promise<MailFilter[]> {
    const filters = await loadJson<MailFilter[]>(FILTERS_FILENAME);
    return filters || [];
}

export async function saveMailFilters(filters: MailFilter[]) {
    await saveJson(FILTERS_FILENAME, filters);
    console.log('Filtros de correo guardados');
}

export async function addMailFilter(email: string, templateId?: string) {
    const existingFilters = await getMailFilters();
    if (existingFilters.find((filter) => filter.email === email)) {
        console.log('El filtro ya existe:', email);
        return;
    }
    const newFilter: MailFilter = { email };
    if (templateId) {
        newFilter.templateId = templateId;
    }
    existingFilters.push(newFilter);
    await saveMailFilters(existingFilters);
    console.log('Filtro de correo agregado');
}

export async function updateMailFilter(email: string, templateId?: string) {
    const existingFilters = await getMailFilters();
    const filterIndex = existingFilters.findIndex((filter) => filter.email === email);

    if (filterIndex === -1) {
        throw new Error(`Filtro con email ${email} no encontrado`);
    }

    existingFilters[filterIndex] = { email, ...(templateId && { templateId }) };
    await saveMailFilters(existingFilters);
    console.log('Filtro de correo actualizado');
}

export async function removeMailFilter(email: string) {
    const existingFilters = await getMailFilters();
    const updatedFilters = existingFilters.filter((filter) => filter.email !== email);
    await saveMailFilters(updatedFilters);
    console.log('Filtro de correo eliminado');
}

// Default template management
export async function saveDefaultTemplateId(templateId: string): Promise<void> {
    await saveJson(DEFAULT_TEMPLATE_FILENAME, { templateId });
}

export async function getDefaultTemplateId(): Promise<string | null> {
    const data = await loadJson<{ templateId: string }>(DEFAULT_TEMPLATE_FILENAME);
    return data?.templateId || null;
}

// OAuth tokens storage (guardado en raíz del proyecto)
const TOKENS_FILENAME = 'tokens.json'
const CREDENTIALS_FILENAME = 'credentials.json'

export async function saveTokens(tokens: OAuthTokens): Promise<void> {
  await saveJson(TOKENS_FILENAME, tokens)
}

export async function loadTokens(): Promise<OAuthTokens | null> {
    const token = await loadJson<OAuthTokens>(TOKENS_FILENAME)
    return token
}

export function sanitizeCredentials(credentials: any): Partial<OAuthTokens> {
    const sanitized: Partial<OAuthTokens> = {}

    if (credentials.access_token != null) sanitized.access_token = credentials.access_token
    if (credentials.refresh_token != null) sanitized.refresh_token = credentials.refresh_token
    if (credentials.scope != null) sanitized.scope = credentials.scope
    if (credentials.token_type != null) sanitized.token_type = credentials.token_type
    if (credentials.expiry_date != null) sanitized.expiry_date = credentials.expiry_date

    return sanitized
}

export async function updateTokens(newTokens: Partial<OAuthTokens>): Promise<void> {
    const existingTokens = await loadTokens()
    const updatedTokens = { ...existingTokens, ...newTokens }
    await saveTokens(updatedTokens)
}

export async function loadCredentials(): Promise<OAuthCredentials> {
  const data = await loadJson<OAuthCredentials>(CREDENTIALS_FILENAME)
  if (!data) {
    throw new Error(`No se encontraron las credenciales en ${CREDENTIALS_FILENAME}`)
  }
  return data
}  

// Watch state storage
export async function saveWatchState(expiration: string): Promise<void> {
    await saveJson('watch-state.json', { expiration })
}

export async function loadWatchState(): Promise<WatchState> {
    const state = await loadJson<WatchState>('watch-state.json')
    return state || { expiration: null }
}