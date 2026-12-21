# Andriuw InformaTech

Sitio web oficial de **Andriuw InformaTech**, emprendimiento de servicios informáticos en Villarrica, Chile, con asistencia remota.

Eslogan: **Soluciones tecnológicas a tu alcance**.

## Tecnologías

- HTML5
- CSS3
- JavaScript vanilla
- Lucide Icons
- Google Fonts (Outfit e IBM Plex Sans)

No usa frameworks, backend ni base de datos.

## Qué incluye

- Landing page responsive
- Navegación suave, menú móvil y botón flotante de WhatsApp
- Formulario con validación que prepara un mensaje de WhatsApp
- Sección de proyectos y experiencia con trabajos reales y enlaces configurables
- SEO básico, Open Graph y datos estructurados locales con información real

## Estructura

```text
andriuw-informatech/
├── index.html
├── css/
│   └── styles.css
├── js/
│   ├── main.js
│   └── config.js
├── assets/
│   ├── images/
│   └── logo/
├── robots.txt
├── render.yaml
└── README.md
```

## Configuración antes de publicar

Edita `js/config.js`:

1. Configura `whatsappNumber` con el número real en formato internacional, sin `+` ni espacios. Ejemplo: `56912345678`.
2. Completa las URLs de redes sociales. Si un valor queda vacío, ese enlace no se muestra.
3. Si más adelante tienes un correo público, puedes agregarlo en el mismo archivo.
4. En `portfolio.rollitosDemoUrl` y `portfolio.nachitosPaginaUrl`, deja la URL publicada o vacíala para ocultar el botón correspondiente.

En `index.html` y `robots.txt`, reemplaza `https://TU-DOMINIO/` por la URL final del sitio cuando esté publicada.

## Vista local

Abre `index.html` en el navegador o sirve la carpeta con cualquier servidor estático:

```bash
npx serve .
```

## Publicar en GitHub y Render

1. Crea un repositorio en GitHub y sube este proyecto.
2. En [Render](https://render.com), crea un **Static Site**.
3. Conecta el repositorio de GitHub.
4. Usa estos valores:
   - **Build Command:** deja vacío
   - **Publish Directory:** `.`
5. Activa el despliegue automático desde la rama principal.

Cada `push` a GitHub actualizará el sitio en Render.

## Notas de contenido

- No se incluyen certificaciones, años de experiencia, testimonios ni clientes inventados.
- El portafolio muestra proyectos de práctica y experiencia real, sin presentarlos como productos comerciales de clientes externos.
- El botón **Ver demo** de Gestión de Rollitos se activa desde `js/config.js`. Si `rollitosDemoUrl` queda vacío, el botón no se muestra.
- El formulario no simula un envío a un servidor: valida los datos y abre WhatsApp con el mensaje preparado.
