export async function login(request, credentials) {
  const res = await request.post('/api/v1/auth/login', {
    data: credentials
  });

  if (!res.ok()) {
    throw new Error('Ошибка входа: ' + res.status());
  }

  return res.json();
}