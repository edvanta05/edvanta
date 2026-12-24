# Prompt: cada clic llega al sitio correcto

Para pegar en Claude Code (u otro asistente con acceso al repositorio) cuando
un enlace abra una página a mitad o al final, o después de agregar páginas.
Se ejecutó por primera vez el 24-dic-2026.

```text
Revisa y corrige la navegación de Edvanta en todas las páginas públicas y en
computador, tablet y celular.

Comportamiento esperado:
1. Un enlace a otra página la abre desde arriba, también si se pulsa en el pie.
2. Un enlace con ancla (/instituciones#paquetes) llega a esa sección, aunque la
   página cargue en diferido, y el título queda visible bajo el encabezado.
3. Un enlace a la página donde ya se está vuelve arriba.
4. «Atrás» y «Adelante» devuelven a la altura donde estaba la persona.
5. El logo de Edvanta lleva siempre al inicio: encabezado, pie, clases, aula,
   Brasil y hoja de vida. Nunca es una imagen suelta.
6. Un filtro o una pestaña que solo cambia la consulta (?q=…) no mueve la página.

Cómo trabajar:
- El único responsable es src/components/PosicionAlNavegar.jsx. No agregues
  window.scrollTo(0, 0) al montar una página: rompe «Atrás».
- Todo desplazamiento por navegación usa behavior: 'instant'. index.css tiene
  scroll-behavior: smooth y una animación se corta a mitad de camino.
- Los hash con «=» (#access_token=…) son de acceso: no los toques.
- Primero reproduce, luego corrige:
    npm run build
    npx vite preview --port 4173
    node scripts/probar-navegacion.mjs http://localhost:4173
  Puedes medir un solo tamaño agregando computador, tablet o celular, y
  recorrer todas las páginas del sitemap con TODAS=1 delante de node.
- Por cada «MAL», corrige la causa: ancla sin su id en la página de destino,
  enlace a una dirección vieja o una página que se desplaza por su cuenta.
- Termina cuando la prueba no muestre ningún «MAL» y npm test pase. Informa
  cuántos enlaces se probaron antes y después, y lo que no se pudo medir.
```

La prueba no llama a la API: las páginas que dependen de ella (el aula, con
sesión) se revisan aparte.
