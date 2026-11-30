import { test, expect } from '@playwright/test';

const API = 'https://jsonplaceholder.typicode.com';

test('1. GET /users/1 devuelve 200 y el usuario esperado', async ({ request }) => {
  const res = await request.get(`${API}/users/1`);
  expect(res.status()).toBe(200);
  const body = await res.json();
  expect(body.id).toBe(1);
  expect(body.username).toBe('Bret');
});

test('2. GET /posts?userId=1 devuelve solo posts de ese usuario', async ({ request }) => {
  const res = await request.get(`${API}/posts`, { params: { userId: '1' } });
  expect(res.status()).toBe(200);
  const body = await res.json();
  expect(body.length).toBeGreaterThan(0);
  expect(body.every((p: { userId: number }) => p.userId === 1)).toBe(true);
});

test('3. POST /posts devuelve 201 con los datos enviados', async ({ request }) => {
  const res = await request.post(`${API}/posts`, {
    data: { title: 'Prueba QA', body: 'Caso creado desde Playwright', userId: 1 },
  });
  expect(res.status()).toBe(201);
  const body = await res.json();
  expect(body.title).toBe('Prueba QA');
  expect(body.userId).toBe(1);
});

test('4. GET /posts/99999 devuelve 404', async ({ request }) => {
  const res = await request.get(`${API}/posts/99999`);
  expect(res.status()).toBe(404);
});
