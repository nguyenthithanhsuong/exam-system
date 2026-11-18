import type { ScreenModel } from './ExamApp';

/** Uses a role-checked API response; no public/static file URLs. */
export async function downloadIncidentAttachment(api: ScreenModel['api'], eventId: string) {
  const result = await api(`/grading/incidents/${encodeURIComponent(eventId)}/attachment`);
  const bytes = atob(String(result.base64 || ''));
  const buffer = new ArrayBuffer(bytes.length);
  const array = new Uint8Array(buffer);
  for (let index = 0; index < bytes.length; index++) array[index] = bytes.charCodeAt(index);
  const url = URL.createObjectURL(new Blob([buffer], { type: String(result.mimeType || 'application/octet-stream') }));
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = String(result.filename || 'minh-chung').replace(/[\\/]/g, '_');
  document.body.append(anchor);
  anchor.click(); anchor.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 10_000);
}
