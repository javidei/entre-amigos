# Entre Amigos

Web privada estática para compartir notas, planes y accesos a servicios externos.

## Integraciones

Los espacios se configuran en `services-config.js`. Se pueden añadir URLs públicas o URLs de reproductores incrustados sin modificar `app.js`.

Nunca se deben guardar en el repositorio secretos, tokens privados, contraseñas, claves OAuth `client_secret` ni credenciales de webhooks. Cuando una conexión necesite secretos, deberá implementarse mediante Supabase Edge Functions u otro backend.

## Versionado

La versión visible se encuentra en `APP_VERSION` dentro de `app.js`. Cada publicación debe actualizar también:

- `CHANGELOG.md`.
- El parámetro `?v=` de los recursos estáticos en las páginas HTML.

Versión actual: **0.2.0**.
