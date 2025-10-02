const xlsx = require('xlsx');

interface SheetData {
  sheetName: string;
  headers: string[];
  rows: any[][];
}

interface ExcelProcessResult {
  fileName: string;
  sheets: SheetData[];
  markdown: string;
}

/**
 * Procesa un archivo Excel y genera un Markdown simple
 */
export async function processExcelFile(file: File): Promise<ExcelProcessResult> {
  const arrayBuffer = await file.arrayBuffer();
  const workbook = xlsx.read(arrayBuffer, { type: 'array' });
  
  const sheets: SheetData[] = [];
  
  // Procesar cada hoja
  for (const sheetName of workbook.SheetNames) {
    const worksheet = workbook.Sheets[sheetName];
    
    // Obtener el rango completo de la hoja (incluyendo celdas dispersas)
    if (!worksheet['!ref']) continue;
    
    const jsonData: any[][] = xlsx.utils.sheet_to_json(worksheet, { 
      header: 1,
      defval: '',
      blankrows: true,
      raw: false // Convertir todo a strings
    });
    
    if (jsonData.length === 0) continue;
    
    const headers = jsonData[0].map(h => String(h || '').trim());
    const rows = jsonData.slice(1);
    
    sheets.push({
      sheetName,
      headers,
      rows
    });
  }
  
  const markdown = generateMarkdownFromSheets(sheets);
  
  return {
    fileName: file.name,
    sheets,
    markdown
  };
}

/**
 * Genera un Markdown simple de todas las hojas
 */
function generateMarkdownFromSheets(sheets: SheetData[]): string {
  let markdown = '';
  
  sheets.forEach((sheet, index) => {
    // Título de la hoja
    if (sheets.length > 1) {
      markdown += `## ${sheet.sheetName}\n\n`;
    }
    
    // Tabla en formato Markdown
    if (sheet.headers.length > 0) {
      // Encabezados
      markdown += `| ${sheet.headers.map(h => h || ' ').join(' | ')} |\n`;
      markdown += `| ${sheet.headers.map(() => '---').join(' | ')} |\n`;
      
      // Filas de datos
      for (const row of sheet.rows) {
        const cells = sheet.headers.map((_, colIndex) => {
          const cell = row[colIndex];
          return formatCellForMarkdown(cell);
        });
        markdown += `| ${cells.join(' | ')} |\n`;
      }
      
      markdown += `\n`;
    }
    
    // Separador entre hojas (excepto la última)
    if (index < sheets.length - 1) {
      markdown += `\n`;
    }
  });
  
  return markdown;
}

/**
 * Formatea una celda para Markdown
 */
function formatCellForMarkdown(cell: any): string {
  if (cell === null || cell === undefined || cell === '') {
    return ' ';
  }
  
  let value = String(cell);
  
  // Escapar pipes
  value = value.replace(/\|/g, '\\|');
  
  // Reemplazar saltos de línea con espacio
  value = value.replace(/\n/g, ' ');
  value = value.replace(/\r/g, '');
  
  return value;
}

/**
 * Procesa un archivo Excel desde un path
 */
export function processExcelFileFromPath(filePath: string): ExcelProcessResult {
  const workbook = xlsx.readFile(filePath);
  const sheets: SheetData[] = [];
  
  for (const sheetName of workbook.SheetNames) {
    const worksheet = workbook.Sheets[sheetName];
    
    if (!worksheet['!ref']) continue;
    
    const jsonData: any[][] = xlsx.utils.sheet_to_json(worksheet, { 
      header: 1,
      defval: '',
      blankrows: true,
      raw: false
    });
    
    if (jsonData.length === 0) continue;
    
    const headers = jsonData[0].map(h => String(h || '').trim());
    const rows = jsonData.slice(1);
    
    sheets.push({
      sheetName,
      headers,
      rows
    });
  }
  
  const fileName = filePath.split('/').pop() || 'excel-file.xlsx';
  const markdown = generateMarkdownFromSheets(sheets);
  
  return {
    fileName,
    sheets,
    markdown
  };
}