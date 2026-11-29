# Pachanga7 · Landing Page

Misión M5 · Pixel Perfect — Web Development I.

## Cómo probarlo
Ejecuta `npm install` y arranca el proyecto con `npm run dev`.
utilizando las DevTools en  se puede  comprobar el diseño mobile-first en `360px`, `768px` y `1280px` sin scroll horizontal. Pulsando el botón `🌙 / ☀️` de la barra superior se alterna entre modo claro y oscuro, recargar la página para ver la animación de entrada  y navegar con la tecla `Tab` para verificar el foco  en enlaces y botones.

## Uso de IA
Usé Gemini como pareja de programación. Ejemplo de prompt real: "¿Cómo se configura en Tailwind v4 el modo oscuro por clase con `@custom-variant` y cómo registro una animación `@keyframes` dentro de `@theme`". Verifiqué cada paso arrancando el servidor (`npm run dev`), comprobando la consola de Vite, probando las vistas de `360px`, `768px` y `1280px` y revisando el modo en claro y oscuro

## Autopsia

1. En `src/index.css` definí los colores de marca, el radio de tarjeta y la animación de entrada como tokens dentro de `@theme` (`--color-cesped`, `--radius-card`, `--animate-entrada`). Descarté la alternativa de usar valores  como `bg-[#15803d]` o `rounded-[16px]` repetidos por todo el JSX porque  obligarían a cambiar cada clase a mano si quisiese cambiar cualquier cosa.
2. Para los botones del Hero decidí crear el componente `Boton.tsx` con variantes y el helper `cn()`  Descarté la alternativa de agrupar las utilidades en clases CSS  con `@apply` porque  no resuelve conflictos al sobrescribir clases.
