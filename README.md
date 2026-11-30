# Portafolio Playwright — fin de semana (Nathan)

Para Natanael Orozco L., QA funcional con 9+ años, ISTQB CTFL.
Herramientas reales de su CV: Jira, Postman, SQL, Selenium con Java/Cucumber
(básico-intermedio), Playwright y Cypress como exposición, inglés técnico
básico-intermedio. No se exagera nivel de automatización: esto es
"en preparación", con pruebas reales que corren.

## Plan de fin de semana

**Sábado (unas 3 h):** instalar, correr las 5 pruebas E2E de Saucedemo,
subir el repo a GitHub.
**Domingo (unas 2 h):** pruebas de API (Playwright + colección Postman),
README, y pegar el enlace del repo en el perfil de Upwork.

## Cómo correrlo

```bash
npm install
npx playwright install chromium
npx playwright test
npx playwright show-report
```

## Qué cubre

E2E en https://www.saucedemo.com (sitio demo público, usuarios de prueba
`standard_user` / `locked_out_user`, contraseña `secret_sauce`):
1. Login válido llega al inventario.
2. Usuario bloqueado muestra el error correcto (caso negativo).
3. Ordenar por precio de menor a mayor deja la lista ordenada.
4. Agregar al carrito suma 1 y el ícono lo refleja.
5. Checkout completo llega a "Thank you for your order!".

API en https://jsonplaceholder.typicode.com (API demo pública, sin llave):
1. GET /users/1 devuelve 200 y el usuario esperado.
2. GET /posts?userId=1 devuelve solo posts de ese usuario.
3. POST /posts devuelve 201 con los datos enviados.
4. GET /posts/99999 devuelve 404 (caso negativo).

Postman: importar `postman/qa-api-saucedemo-y-jsonplaceholder.postman_collection.json`
y correrla con el runner; es la misma API, para mostrar el trabajo en Postman.

## Para el perfil de Upwork

Pegar en el perfil, sin mentir sobre el nivel:

> Automation in progress: Playwright E2E + API portfolio on GitHub —
> 5 E2E tests (login, sorting, cart, checkout, locked-user negative case)
> and 4 API tests on a public demo site/API, with a Postman collection.
> [enlace al repo]
