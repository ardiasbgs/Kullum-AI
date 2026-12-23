import { postJSON } from './api';

export async function submitMediaJob({ config, sourceType, file, sourceUrl, concept }) {
  if (sourceType === 'none') return null;
  if (!config.aiEnabled) {
    throw new Error('Engine AI belum dikonfigurasi di backend.');
  }

  const job = {
    tool: concept.template.id,
    topic: concept.topic,
    tone: concept.tone,
    duration: concept.duration,
    format: concept.format
  };

  if (sourceType === 'url') {
    const url = new URL(sourceUrl);
    if (url.protocol !== 'https:') {
      throw new Error('URL sumber harus menggunakan HTTPS.');
    }
    return postJSON('/api/ai/jobs', { ...job, sourceUrl: url.toString() });
  }

  if (!file) {
    throw new Error('Pilih file media terlebih dahulu.');
  }
  if (!config.storageEnabled) {
    throw new Error('Storage belum dikonfigurasi untuk upload media.');
  }

  const presigned = await postJSON('/api/media/presign', {
    filename: file.name,
    type: file.type,
    size: file.size
  });
  const uploadResponse = await fetch(presigned.uploadUrl, {
    method: 'PUT',
    headers: { 'Content-Type': file.type },
    body: file
  });
  if (!uploadResponse.ok) {
    throw new Error('Upload media ke storage gagal.');
  }
  return postJSON('/api/ai/jobs', { ...job, storageKey: presigned.key });
}
