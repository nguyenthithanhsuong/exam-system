/** Common browser-side evidence validation. API repeats all checks before storing. */
export type IncidentFile = { filename: string; mimeType: string; base64: string };
export const MAX_INCIDENT_FILE_BYTES = 2 * 1024 * 1024;
const supported: Record<string, string> = { pdf: 'application/pdf', png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', txt: 'text/plain' };

export async function prepareIncidentFile(file: File): Promise<IncidentFile> {
  if (file.size < 1 || file.size > MAX_INCIDENT_FILE_BYTES) throw Error('File phải có nội dung và không vượt quá 2 MB.');
  const ext = file.name.split('.').at(-1)?.toLowerCase() || '';
  const mimeType = supported[ext];
  if (!mimeType || (file.type && file.type !== mimeType)) throw Error('Chỉ hỗ trợ PDF, PNG, JPG hoặc TXT.');
  const base64 = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || '').split(',')[1] || '');
    reader.onerror = () => reject(Error('Không đọc được file minh chứng.'));
    reader.readAsDataURL(file);
  });
  if (!base64) throw Error('File rỗng hoặc không đọc được.');
  return { filename: file.name, mimeType, base64 };
}
