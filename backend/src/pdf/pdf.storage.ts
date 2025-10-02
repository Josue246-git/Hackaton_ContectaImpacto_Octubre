import { writeFile, readFile } from 'fs/promises'
import { join } from 'path'

const STORAGE_DIR = join(__dirname, '../../data')
const PDF_DEFAULT_TEMPLATE_FILENAME = 'pdf-default-template.json'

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

// PDF default template management
export async function savePDFDefaultTemplateId(templateId: string): Promise<void> {
  await saveJson(PDF_DEFAULT_TEMPLATE_FILENAME, { templateId });
}

export async function getPDFDefaultTemplateId(): Promise<string | null> {
  const data = await loadJson<{ templateId: string }>(PDF_DEFAULT_TEMPLATE_FILENAME);
  return data?.templateId || null;
}
