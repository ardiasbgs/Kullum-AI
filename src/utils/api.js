export async function postJSON(path, body) {
  const response = await fetch(path, {
    method: 'POST',
    credentials: 'include',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body)
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const error = new Error(data.message || 'Permintaan tidak berhasil');
    error.code = data.code || data.error || 'REQUEST_FAILED';
    error.status = response.status;
    throw error;
  }
  return data;
}
