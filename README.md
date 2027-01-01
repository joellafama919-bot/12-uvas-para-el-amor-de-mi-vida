# 12 uvas para mi risita hermosa 💚🍇

Página romántica para GitHub Pages con una ilustración inspirada en mi risita hermosa, doce uvas verdes animadas y deseos guardados en Firebase.

## Archivos

Sube **todos los archivos de esta carpeta** a la raíz del repositorio de GitHub. No subas el ZIP: primero extráelo en tu computadora.

- `index.html`, `styles.css`, `app.js`: página principal.
- `risita-munequita.webp`: ilustración usada en la página.
- `firebase-config.js`: configuración web de Firebase y correo del administrador.
- `firestore.rules`: reglas de seguridad de Firestore.
- `admin.html`, `admin.js`: panel privado para leer los deseos.

## Publicación

En GitHub abre **Settings > Pages** y comprueba que esté seleccionado **Deploy from a branch**, rama `main` y carpeta `/ (root)`. Después de guardar los cambios en el repositorio, GitHub Pages vuelve a publicar la página automáticamente.

## Enlaces

- Página para mi risita hermosa: `https://TU-USUARIO.github.io/TU-REPOSITORIO/`
- Panel privado: `https://TU-USUARIO.github.io/TU-REPOSITORIO/admin.html`

## Firebase

La configuración web del proyecto `uvas-para-mi-amor` y el correo administrador `joelcamam004@gmail.com` están incorporados en `firebase-config.js`. Habilita **Anonymous** y **Email/Password** en Firebase Authentication. Crea el usuario administrador con ese correo y una contraseña privada.

Las reglas de `firestore.rules` corresponden a la ruta `participants/{uid}/wishes/{wishId}`. Si las reglas ya están publicadas en el proyecto correcto, no hace falta cambiarlas otra vez.

## Cómo se guardan los deseos

Mi risita hermosa puede guardar cada una de las doce uvas una sola vez. La página incluye el botón **Ver mis deseos guardados** para volver a leerlos desde el mismo navegador. El panel `/admin.html` permite al administrador consultar los deseos guardados.

La sesión anónima queda asociada al navegador. Si se borran los datos del navegador o se cambia de dispositivo, Firebase puede crear otra sesión y aparecerá un tablero nuevo.
