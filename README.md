# Fundación Tools · Sitio web y Academia Virtual

Sitio estático (HTML + Tailwind CSS + JavaScript) con registro, inicio de sesión y el curso
**Introducción al campo laboral** (22 actividades). Todo se guarda en `localStorage`; no necesita servidor ni base de datos.

## Páginas
| Archivo | Descripción |
|---|---|
| `index.html` | Página de inicio |
| `academia.html` | Catálogo con búsqueda y filtro por tipo de curso |
| `curso.html?id=…` | Detalle del curso e inicio / continuación / repetición |
| `actividades.html` | Reproductor de las 22 actividades, retroalimentación y resultado (requiere sesión) |
| `registro.html` · `login.html` | Alta e inicio de sesión |

## Probar en local
Abre una terminal en esta carpeta y ejecuta cualquiera de estos comandos, luego entra a http://localhost:8080
```
python3 -m http.server 8080
# o bien
npx serve .
```

## Desplegar
Es un sitio 100 % estático: sube **toda la carpeta** tal cual a Netlify (arrastrar y soltar), Vercel, GitHub Pages,
Cloudflare Pages o cualquier hosting con Apache/Nginx. Usa HTTPS para que el hash de contraseñas use `crypto.subtle`.
No hay paso de compilación obligatorio: `css/tailwind.css` ya viene generado.

## Cambiar estilos (Tailwind)
Los colores de marca están en `src/input.css` (`brand` naranja, `navy` azul, `sand` beige, `ink` gris).
Si añades clases de Tailwind nuevas en los HTML o JS, vuelve a generar el CSS:
```
npm install
npm run build:css
```
Los componentes propios (botones, opciones, formularios) están en `css/styles.css`.

## Editar el cuestionario
Todas las preguntas están en `js/questions.js`. Tipos: `multiple`, `tf`, `order`, `match`, `fill`, `conv`, `conv-fill`.
Cada una lleva su aprendizaje esperado (`ae`), la respuesta correcta y la retroalimentación.

## Datos en localStorage
| Clave | Contenido |
|---|---|
| `ft_users` | Usuarios (nombre, correo, sal y hash SHA-256 de la contraseña) |
| `ft_session` | Correo de la sesión activa |
| `ft_progress` | Avance, respuestas, último resultado y mejor resultado por usuario y curso |

**Importante:** `localStorage` vive solo en el navegador de cada persona. Las cuentas no se comparten entre dispositivos y
no sustituyen a un sistema de autenticación real (cualquiera con acceso al navegador puede ver o borrar esos datos).
Para producción con usuarios reales conviene migrar `js/store.js` a un backend; el resto del sitio solo usa la API de `FT`.

## Notas de contenido
- Se corrigió "Comunicación acertiva" por **Comunicación asertiva**.
- Solo "Introducción al campo laboral" tiene actividades; los demás cursos muestran "Próximamente".
- Los enlaces de Facebook e Instagram del pie apuntan a `#`: reemplázalos en `js/layout.js`.
- Tipografía Raleway desde Google Fonts (si no carga, usa la del sistema).
