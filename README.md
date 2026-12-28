# Monterroso Dev Studio — página web

Páginas web y sistemas a la medida, hechos en Guatemala.

## Cómo cambiar datos (sin programar)

Todo lo que se actualiza seguido está en un solo archivo: **`src/lib/site.ts`**.

- Contacto (correo, teléfono, WhatsApp), horario
- Link de tu GitHub y redes sociales
- El link de demo de cada proyecto (sección "Trabajos")
- Precios de los planes
- Textos de la portada (`portada`: titular, frase, papeles y tarjetas)
- Textos de las secciones nuevas (`sistema`: servicios, lo que hoy se hace a mano, pasos, negocios y necesidades de la propuesta)

Desde github.com:

1. Abre `src/lib/site.ts` en este repositorio.
2. Toca el lápiz (Edit this file).
3. Cambia lo que necesites. Donde dice `null` significa "todavía no hay": cámbialo por el texto o link entre comillas.
4. Toca **Commit changes**.

En uno o dos minutos la página se publica sola con el cambio (pestaña **Actions** para ver el avance).

### Reglas al editar `site.ts`

- El texto va entre comillas: `"así"`.
- No borres las comas del final de cada línea.
- `phoneDisplay` es el teléfono como se ve en la página; `whatsapp` lleva solo números, con código de país (502).
- Horario: `hours: { es: "Lunes a viernes, 8:00 a 17:00", en: "Monday to Friday, 8am to 5pm" }`
- GitHub: `github: "https://github.com/tu-usuario"`
- Redes: `social: [{ label: "Instagram", href: "https://instagram.com/tu-cuenta" }]`
- Demo de un proyecto: cambia `demo: null` por `demo: "https://..."`. El tipo (`cat`) puede ser `"web"`, `"panel"`, `"erp"` o `"esp"` (especializado).
- Los precios se editan en Monterroso World (Trabajo → Precios públicos) y la página los lee en vivo.
- Lo que está debajo de los proyectos no hace falta tocarlo.

## Fotos

Están en `public/images/`, en WebP comprimido. Para cambiar una, sube otra con el mismo nombre.

## Para programadores

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # genera la página estática en out/
```

Next.js (exportación estática) + Tailwind 4 + shadcn/ui. Se publica con GitHub Actions en GitHub Pages (`.github/workflows/publicar.yml`).
