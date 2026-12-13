# Celebra — contexto para Claude

Lee esto antes de trabajar en Celebra. Responde en español, con "tú", cercano y concreto. La dueña es **Ana** (ingeniera en computación, vive en Santiago de Chile). Su hermana **Yenny** y su mamá **Mirna** llevan el taller en Caripe.

## Qué es
- Taller familiar de fiestas en Caripe, Monagas, Venezuela: piñatas, arreglos, globos, chupeteras, toppers, cotillón y detalles hechos a mano. Empezó en el garaje de la casa.
- Web: somoscelebrave.com · Instagram: @somoscelebra.ve.
- Todo se vende por WhatsApp. Los packs van "a consultar por WhatsApp".
- Firma en libros y correos: solo **Yenny y Ana**. A Mirna se la nombra únicamente en Quiénes somos (/contacto/), donde se cuenta cómo nació Celebra.
- Sellos de marca: "Tu idea, nuestra fiesta" y decir "En Celebra…". Colores: rosa #db3978, tinta #16171a, crema. Poco morado, porque satura la vista.

## Cómo está hecha la web
- Repositorio GitHub `AnaGV/Celebra`, rama `main`. Cada push se publica solo en Cloudflare (check "Workers Builds: celebra"). Un 504 de Cloudflare es pasajero: se reintenta con un commit vacío.
- Stack: Astro estático (`src/`) más un Cloudflare Worker (`worker/index.ts`) para las rutas `/api/*`, `/ref/*` e Instagram.
- R2 `celebra-fotos-cotizaciones` (binding FOTOS); correo con send_email; cron diario `0 12 * * *`.
- Probar en local: `npx astro build` y `npx wrangler dev --port 8788 --local`. El archivo `.dev.vars` (ignorado por git) tiene claves de prueba.
- Antes de cambios grandes: borrador, capturas y aprobación de Ana. Después, publicar.

### Mapa
| Ruta | Archivo | Qué es |
|---|---|---|
| / | src/pages/index.astro | Carrusel: el banner de Navidad (`XmasBanner.astro`) es la 1.ª lámina; se quita en enero. En el teléfono el carrusel es más bajo (todas las láminas igual de altas, foto 16:10, sin descripción) y el banner muestra la cuenta regresiva «Navidad llega en» (píldora blanca con letra roja + días/horas/min; también en computador, bajo el botón; `?pill=dorado|rosa|negro` para probar colores). «Haz tu pedido navideño» → /fiestas/navidad/ (tipo con `temporada: true`: tiene página y sale en el cotizador, pero no en la grilla del inicio ni con packs). Club 10%, Instagram, ideas, mapa |
| /club/ | src/pages/club.astro + worker/club.ts | Cumpleaños de seres queridos. El código de 10% (uno por correo, una compra) llega al juntar 3 fechas (`MIN_FECHAS_CODIGO` en src/config/club.ts); con menos se guardan igual, sin código. Las fechas se SUMAN entre registros del mismo correo (máx. 10). El formulario empieza con 1 fecha y un aviso «🎁 Bonus» opcional |
| /servicios/ | src/pages/servicios.astro | "Lo hacemos nosotras" + vitrina de aliados con estilo Celebra (máx. 6, 2 por fila en teléfono, filtros si hay más de 6) + formulario "¿Quieres ser aliado de Celebra?" (en el teléfono solo título y 3 puntos; el texto completo va en «ⓘ Más info»; «¿Cómo atiendes?» es desplegable) |
| /directorio/ (antes /salones/, redirige) | src/pages/directorio.astro + src/config/directorio.ts | Guía neutral de Caripe: la tarjeta de Celebra siempre arriba; los aliados NO se marcan como aliados: llevan "📅 Agenda en línea" (filtro `?agenda=1`) y se mezclan con todos en el orden del día |
| /reservar/?a=id | src/pages/reservar.astro | Reserva con un aliado |
| /aliado/ | src/pages/aliado.astro | Panel del aliado (enlace privado `#<id>.<token>`, se recuerda en localStorage o se pega) |
| /admin/aliados/ | src/pages/admin/aliados.astro | Admin de Ana (clave CELEBRA_ADMIN_KEY) |
| /admin/pedidos/ | src/pages/admin/pedidos.astro + worker/pedidos.ts | Confirmar pagos manuales del libro y subir el PDF privado |
| /ref/<id> | worker/foto.ts | Fotos de referencia y capturas: se borran al descargar o a las 24 h; `?aliado=1` muestra el botón al panel |
| Instagram | worker/instagram.ts | Feed sincronizado a diario; comentarios aprobados por correo |

### Cotizador (desde el 11 nov 2026)
- `src/components/Cotizador.astro` (va dentro de HomeNav, una copia por página). En el inicio se muestra dentro de `#cot-home`; en las demás páginas se abre encima (ventana / hoja en el teléfono) sin cambiar de página. Atrás del teléfono y Esc lo cierran.
- 3 pasos que se deslizan: 1 Tu fiesta (la FECHA va primero, tipo, invitados) · 2 Cómo la imaginas (pack o piezas sueltas, temática, foto) · 3 Tus datos (resumen con «Cambiar», nombre, correo) → WhatsApp. Al cambiar de pack, invitados toma el máximo del pack si el número no cabe en su rango. Barra «Tu cotización» en vivo, «Empezar de cero», lo escrito se guarda en sessionStorage.
- Mobile first (se diseña a 390 px y después se revisa en computador). La fecha es un campo «📅 Elige la fecha ▾» que despliega un calendario propio (lunes primero, días pasados apagados, domingos «solo retiro»); no se usa input type=date. En el teléfono, los pasos de arriba muestran solo el número de los que no están activos. En el inicio, #reservar va así: en el teléfono: título (con botón «ⓘ Cómo funciona» que abre una ventana con los 4 pasos) → cotizador → «⏰ Pide con 2 a 3 semanas de anticipación»; en computador: título y «Cómo funciona» completo a la izquierda, cotizador a la derecha.
- Cualquier enlace a `#reservar` o `[data-cotizar]` lo abre y precarga: `data-cot-pack`, `data-cot-item`, `data-cot-tipo`, `data-cot-tematica`, `data-cot-paso`. También `?pack=` en enlaces viejos.
- Agenda del taller, parte 1: `src/config/taller.ts` (anticipación y peso por producto). Nunca bloquea: avisa al cliente y marca el WhatsApp con «⚠️ Pide con N días…». Parte 2 pendiente: panel para confirmar pedidos y semáforo de carga por fecha (tope 4 cosas por día).
- Packs en carrusel deslizable: `src/components/PacksCarrusel.astro` (en /packs/ y /fiestas/*).

### Secretos (solo en Cloudflare, nunca en el chat ni en el código)
CELEBRA_FORM_KEY (la usa otra parte; no cambiarla), CELEBRA_ADMIN_KEY, IG_APP_ID, IG_APP_SECRET, IG_CONFIG_ID, IG_USER_ID. Token de Instagram en R2 `privado/ig.json`.

## Aliados (marketplace)
- Celebra trae clientes con publicidad. **Nunca cobra ni ve el dinero** (por el SENIAT): el cliente paga directo al aliado por Pago Móvil o Binance, y el aliado verifica en su panel.
- Planes: **Gratis** (activo; el cliente envía la reserva al WhatsApp del aliado con un botón) y **Pro** (próximamente; WhatsApp Cloud API, unos $0,02 por reserva). La publicidad se cobra aparte.
- Lógica de agenda: `src/lib/agenda.ts`, compartida por la página y el worker.
  - Horario por aliado: desde/hasta en minutos (puede pasar de 1440, la madrugada) y días de la semana.
  - Servicios por tipo: `hora` (minHoras), `evento` (duración fija) y `unidad` (cupo por día). `cantidad` = cupo simultáneo.
  - La reserva aparta 24 h. Si el día está lleno, el cliente puede mandar una "consulta de hora extra" que no aparta nada.
- Teléfonos: `src/lib/telefono.ts`. Un celular venezolano siempre se guarda con +58, y el cliente confirma su número antes de enviar. El número del aliado no se muestra en la página.
- R2: `aliados/<id>.json`, `aliados-fotos/<id>/1|2`, `reservas/<aliado>/<res>.json`.

## Reglas que no se rompen
1. Los secretos nunca van en el chat ni en el código.
2. Celebra no maneja pagos de aliados.
3. No publicar la dirección de la tienda ni del garaje.
4. El PDF completo del libro pagado nunca va en el repositorio ni en la web pública.
5. Las bajas de correo se respetan siempre.
6. Las fotos de referencia y las capturas de pago se borran solas.
7. No se modifican los productos de Celebra en las imágenes.
8. Nada de personajes con marca ni nombres de niños en nuestras composiciones.
9. Higgsfield solo cuando Ana lo pide. En Meta, solo la cuenta "Celebra Ads".

## Libros
- **Fiestas que se recuerdan** (32 págs.). Tarjeta y PayPal por **Gumroad** desde dic 2026: https://celebration47.gumroad.com/l/fiestas (products.ts → gumroadUrl; el método sigue llamándose 'lemon' en el código). Gumroad paga a la cuenta Scotiabank de Ana en CLP desde $100. El checkout manda el código al final de la ruta (/l/fiestas/CAPITULO20?wanted=true). Lemon Squeezy rechazó la tienda (cerró tiendas nuevas).
  - Cuenta del negocio (dic 2026): Banco de Venezuela 0102-0606-51-0000074599, titular Ana Vera, V-19.381.324 (src/config/site.ts → payments.pagoMovil). Pago Móvil al 0422-0552158 (si `phone` queda vacío, el checkout lo muestra como «Transferencia en bolívares»). Monto en Bs con la tasa BCV de /api/tasa.
  - Publicado en Lemon Squeezy (tienda 513563, producto 1508631, variante 2348869); checkout conectado en src/config/products.ts y `demoMode: false`.
  - Capítulo gratis SIN n8n (worker/libro.ts): /api/lead guarda el contacto en R2 (leads/), crea el código y envía el PDF con Resend (secreto RESEND_API_KEY; dominio verificado en Resend, región São Paulo). Códigos: con LEMON_API_KEY, únicos FIESTAxxxxxx (20%, 1 uso, 48 h, creados en Lemon y en R2 codigos/); sin ella, el compartido CAPITULO20 (crearlo a mano en Lemon). /api/codigo valida contra R2. Config en src/config/lemon.ts (cambiar variantId al pasar a modo real).
  - n8n descartado (costo). Lo que hacía se hace en el worker: correos con Resend (plantilla única en worker/correo.ts, imágenes en public/img/correo/), CAPI de Meta pendiente (secreto META_CAPI_TOKEN).
  - Pagos manuales (Pago Móvil, Binance, local): /admin/pedidos/ (worker/pedidos.ts). Lista R2 pedidos/, «Confirmar pago y enviar libro» manda un enlace personal /descarga/<token> (14 días, 10 descargas). El PDF completo se sube desde esa página a R2 privado/libro/fiestas.pdf (nunca al repo).
  - Probado (16 nov): compra por Pago Móvil → confirmación en /admin/pedidos/ → libro llegó por correo. Capítulo gratis y CAPITULO20 probados. Lemon Squeezy: tienda en revisión (modo prueba); al aprobar, Copy to Live Mode del producto y CAPITULO20 y actualizar checkout + variantId.
  - Próxima versión: "Lista de compras" con cantidades.
  - Los videos irán después con un QR a una página propia.
- **Mi Navidad hecha en casa**: portada v2 lista (escena de papel azul noche).
  - Imprimibles hechos: toppers, copos de nieve, cajas y reno con trineo.
  - Falta: medidas y materiales reales de Ana para las piñatas, chupeteras y vasos.

## Pendientes
- Más aliados (hoy solo Cesar, sonido).
- Aliados de retiro (tortas, pasapalos): guardar el modo y la dirección del local en la ficha y que la reserva diga "Retiras en…".
- Decidir si se agrega un WhatsApp de respaldo y un campo "Dirección del local".
- Plan Pro y recordatorio mensual de "sigo activo".
- Llenar las categorías vacías del directorio.
- Blog "Taller abierto", otro día y sin agregarlo al menú de arriba.
- Foto de las tres para Quiénes somos.
- Meta: verificación de dominio y CAPI.
- Probar el resumen diario del Club.
- Quitar el banner de Navidad en enero (y el tipo «navidad» de src/config/celebra.ts).
- Agenda del taller parte 2: panel «Confirmar pedido» + calendario de colores por carga.
