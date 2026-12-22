# Video con personajes, sin pagar por clip

Anima a los personajes por piezas (cuerpo, brazos, piernas, ojos y cejas) y monta escenas con transiciones, rótulos y sonido.
Las imágenes de los personajes no están aquí: se guardan en el repositorio del canal. Este repositorio es público.

Carpeta de trabajo (`VIDEO_DIR`): `orig/<personaje o escenario>.png`, `clips/<clip>.mp4` y `ui/`.

1. `pip install opencv-python-headless numpy`
2. `python3 separar_piezas.py`: separa las piezas y deja una hoja de revisión.
3. `node rotulos.cjs` (desde la raíz del repositorio): textos en pantalla.
4. `python3 sonido.py`: efectos sincronizados.
5. `python3 animar.py foto 1.0 5.2`: cuadros sueltos para revisar.
6. `python3 animar.py video <cuadro inicial> <cuadro final>`: tramo de video. Se pueden correr cuatro a la vez.
7. Unir los tramos y el sonido con ffmpeg.

La prueba de `animar.py` dura 27 segundos. Para otra clase se cambian las escenas, no los personajes.
