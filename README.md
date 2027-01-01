# 12 uvas para Lizyn 🍇

Página estática para GitHub Pages con Firebase Authentication y Cloud Firestore.

## 1. Crear Firebase
1. Entra a https://console.firebase.google.com/ y crea un proyecto.
2. Añade una aplicación web y copia su configuración en `firebase-config.js`.
3. En **Authentication > Sign-in method**, habilita:
   - Anonymous
   - Email/Password
4. En **Firestore Database**, crea una base de datos en modo producción.
5. En **Authentication > Users**, crea tu usuario administrador con correo y contraseña.
6. Copia exactamente ese correo en `ADMIN_EMAIL` dentro de `firebase-config.js`.
7. En `firestore.rules`, reemplaza `joelcamam004@gmail.com` por el mismo correo y publica las reglas.

## 2. Publicar los archivos en GitHub
1. Crea un repositorio público, por ejemplo `12-uvas-lizyn`.
2. Sube todos los archivos de esta carpeta a la raíz del repositorio.
3. Abre **Settings > Pages**.
4. En **Build and deployment**, elige **Deploy from a branch**.
5. Selecciona `main` y `/ (root)`, y guarda.
6. Espera a que GitHub Pages publique la web. El enlace será parecido a:
   `https://TU-USUARIO.github.io/12-uvas-lizyn/`

La página pública es `index.html`. Tu panel privado será:
`https://TU-USUARIO.github.io/12-uvas-lizyn/admin.html`

## 3. Seguridad y comportamiento
- Lizyn entra sin crear cuenta mediante autenticación anónima de Firebase.
- Cada uva se guarda en `participants/{uid}/wishes/{1..12}`.
- Las reglas permiten crear cada documento una sola vez y bloquean cambios y borrados.
- El panel exige iniciar sesión con Email/Password y verifica el correo administrador.
- La lectura de todos los deseos se autoriza en Firestore únicamente al correo administrador configurado.

## 4. Antes de compartir
- Prueba el sitio desde una ventana privada o desde otro celular.
- Guarda el enlace `/admin.html` para ti y comparte solo el enlace principal.
- No subas contraseñas, claves privadas ni archivos de credenciales de Firebase Admin SDK.
- La configuración web de Firebase contiene una API key pública de cliente; la protección real está en Authentication y las reglas de Firestore.
- No uses la contraseña del panel como contraseña de otras cuentas.

## Nota sobre identidad del participante
La página usa autenticación anónima persistente del navegador. Los deseos se agrupan bajo ese identificador. Si Lizyn borra los datos del navegador o cambia de navegador/dispositivo, Firebase puede crear otro identificador y verá un tablero nuevo. Para evitarlo al máximo, que complete las 12 uvas desde el mismo navegador y dispositivo.


## Configuración ya incorporada
La configuración web del proyecto `uvas-para-mi-amor` y el correo administrador
`joelcamam004@gmail.com` ya están incorporados en `firebase-config.js`.
Las reglas de `firestore.rules` corresponden a la ruta real usada por `app.js`:
`participants/{uid}/wishes/{wishId}`.

Importante: crea el usuario administrador en Firebase Authentication > Users
con ese correo y una contraseña que solo tú conozcas. No compartas esa contraseña.
