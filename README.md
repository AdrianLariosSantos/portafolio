# Portafolio Adrian - Vue + Vite

Portafolio personal con las secciones:

- Inicio
- Sobre mi
- Experiencia
- Habilidades
- Casos de estudio
- Proyectos publicos
- Curriculum
- Contacto

## Desarrollo local

```bash
npm install
npm run dev
```

## Build local

```bash
npm run build
npm run preview
```

## Publicar en GitHub Pages

Este proyecto incluye el workflow [deploy.yml](.github/workflows/deploy.yml).

1. Sube el proyecto a GitHub.
2. Asegurate de trabajar sobre la rama `main`.
3. En GitHub, ve a `Settings > Pages`.
4. En `Build and deployment`, selecciona `Source: GitHub Actions`.
5. Haz push a `main` y espera que termine la accion `Deploy to GitHub Pages`.

La URL final suele ser:

```txt
https://TU-USUARIO.github.io/NOMBRE-REPOSITORIO/
```

## Personalizacion rapida

- Contenido principal: `src/App.vue`
- Estilos y look & feel: `src/style.css`
- Enlaces reales de GitHub, LinkedIn y correo: seccion Contacto en `src/App.vue`
- Boton de CV: reemplaza `href="#"` por el enlace real de tu PDF
# portafolio ̣̣
