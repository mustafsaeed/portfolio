---
title: "Construyendo Timepaid: una app de registro de horas y facturación sin conexión para autónomos"
date: 2026-12-24
summary: Por qué hice una app para Windows que registra tus horas y las convierte en facturas por un pago único, sin cuenta y sin nube, y cómo está construida con WinUI 3, .NET 10, EF Core, SQLite y QuestPDF.
tags: [timepaid, dotnet, winui, autónomos, windows]
image: /assets/blog/timepaid/og-es.png
---

Soy desarrollador freelance, y durante años mi forma de facturar fue esta: apuntar las horas en una herramienta, pasarlas a una hoja de cálculo a final de mes, montar la factura con una plantilla, exportarla a PDF, mandarla por correo y luego intentar acordarme de quién había pagado. Todas las herramientas que prometían arreglarlo me pedían lo mismo: una cuota mensual, una cuenta y los nombres, tarifas y facturas de mis clientes en sus servidores.

Para un autónomo que trabaja solo, es mucho a cambio de algo que, en el fondo, es un cronómetro y un PDF. Así que hice [Timepaid](/es/products/timepaid/): una aplicación para Windows que registra tu tiempo, lo convierte en presupuestos y facturas, y te enseña quién te debe dinero todavía. Pagas una vez. No hay que crear ninguna cuenta. Funciona totalmente sin conexión, y todo se queda en una base de datos en tu propio PC.

El artículo tiene dos partes. La primera es para autónomos y freelancers: qué hace la aplicación y cómo es usarla, desde el temporizador hasta la factura cobrada. La segunda es para desarrolladores: cómo está construida, las reglas sobre dinero y datos que fijé desde el primer día, y lo que costó pasar la publicación en Microsoft Store. Termino con las lecciones que me habría gustado saber al empezar.

## Lo que hace, en 40 segundos

<figure class="post-video">
<video controls muted preload="metadata" width="1920" height="1080" poster="/assets/blog/timepaid/demo-es-poster.webp">
<source src="/assets/blog/timepaid/demo-es.mp4" type="video/mp4">
<a href="/assets/blog/timepaid/demo-es.mp4">Descargar el vídeo de demostración (MP4, 2 MB)</a>
</video>
<figcaption>Demostración sin sonido, 43 segundos. En la página Tiempo se inicia el temporizador para «Diseño de la portada» en el proyecto Rediseño web, se cambia a otra tarea con un clic y se detiene. Desde Inicio, el botón Facturar junto a Tostadores del Puerto abre la lista de tiempo y gastos sin facturar; todo se añade a una factura nueva, que se emite como FAC-1046 por 2.366,55 €. Se muestra el PDF de la factura, se registra el pago completo y la factura queda pagada. De vuelta en Inicio, el trabajo sin facturar baja a 2.902,50 € y el cliente desaparece de la lista «Listo para facturar».</figcaption>
</figure>

Todo lo que aparece en el vídeo y en las capturas es inventado: son datos de demostración.

## Para quién es

Timepaid es para autónomos y freelancers que trabajan frente al ordenador: desarrolladores, diseñadores, redactores y consultores. Gente que cobra por horas o por proyecto, que tiene unos pocos clientes a la vez y que emite unas cuantas facturas al mes. No es un programa de contabilidad ni de nóminas. Cubre el tramo que va de «empiezo a trabajar en esto» a «esta factura está cobrada».

Tres decisiones marcan todo lo demás:

- **Pagas una vez.** 24,99 € en un pago único en Microsoft Store, con 30 días de prueba gratis. Sin suscripción y sin cuota mensual.
- **Tus datos se quedan en tu PC.** Sin cuenta, sin inicio de sesión y sin servidor de sincronización. Timepaid no hace ninguna conexión a internet por su cuenta; solo se conecta cuando la compras, y eso ocurre en la ventana de la propia Microsoft Store.
- **Sin rastreo.** Ni telemetría, ni analíticas, ni anuncios.

## Un recorrido: del temporizador a la factura cobrada

![Inicio: las horas de la semana, el trabajo sin facturar, lo pendiente de cobro y lo vencido, los clientes listos para facturar y las facturas que revisar](/assets/products/timepaid/home.es.png)

La aplicación se abre en **Inicio**, que responde a las preguntas que antes me contestaba una hoja de cálculo: cuántas horas llevo esta semana, cuánto trabajo tengo sin facturar, cuánto me deben y si hay algo vencido. Debajo hay dos listas: los clientes con más trabajo sin facturar, cada uno con su botón Facturar, y las facturas que conviene revisar, con las vencidas primero.

### 1. Registra el tiempo

![Tiempo: el temporizador con la descripción de la tarea, el proyecto y el botón Facturable, encima de los registros de la semana agrupados por día](/assets/products/timepaid/time.es.png)

El temporizador está arriba en la página **Tiempo**. Escribes en qué estás trabajando, eliges el proyecto y pulsas Iniciar. También puedes iniciarlo y detenerlo con Ctrl+T desde cualquier parte de la aplicación, o desde el icono de la bandeja del sistema, y la barra de título siempre muestra qué está en marcha y desde cuándo.

Cambiar de tarea es un clic: cada registro de la lista tiene un botón de reproducir que detiene el temporizador actual y empieza esa tarea en el mismo instante, así que no quedan huecos ni solapamientos que corregir después. Si cierras la ventana con un temporizador en marcha, Timepaid sigue en la bandeja.

Los detalles que importan cuando usas un temporizador todos los días:

- **Detección de inactividad.** Si te levantas del ordenador, Timepaid lo nota y, al volver, te pregunta qué hacer con ese tiempo. La respuesta por defecto es conservarlo, para que nunca se pierda tiempo por accidente.
- **Registros a mano.** ¿Se te olvidó iniciar el temporizador? Añade el registro a mano. La duración se puede escribir como 1:30, 1,5, 90m o 1h 30m, y Timepaid te avisa si se solapa con otro registro.
- **Tu semana de un vistazo**, con las horas totales y las facturables, y filtros por proyecto y por estado de facturación.

### 2. Convierte el tiempo sin facturar en una factura

![Añadir trabajo sin facturar: un diálogo con los registros de tiempo y gastos sin facturar del cliente, todos seleccionados, con opciones de fechas, agrupación de líneas e impuesto](/assets/blog/timepaid/unbilled-es.webp)

Cuando toca facturar a un cliente, pulsas Facturar junto a su nombre en Inicio. Timepaid crea un borrador y abre la lista de todo lo que aún no le has facturado: registros de tiempo y gastos facturables, como una fuente o una licencia de plantilla que compraste para su proyecto. Puedes elegir un rango de fechas si solo quieres facturar una parte, y decidir si cada proyecto va en una línea o cada registro en la suya.

La tarifa sale del sitio más concreto que la tenga: el proyecto, luego el cliente y luego tu tarifa general. También hay proyectos a precio cerrado. Cada línea puede llevar su propio tipo de impuesto, y puedes añadir líneas a mano, como un descuento.

![Una factura emitida con sus líneas de tiempo y de gastos, el total y sus pagos](/assets/products/timepaid/invoice.es.png)

El borrador se guarda mientras escribes. Cuando está listo, pulsas **Emitir**. En ese momento la factura recibe su número, y a partir de ahí sus líneas ya no cambian. Si falta algo, como la dirección del cliente, Emitir te dice antes qué tienes que corregir.

### 3. Envía un PDF limpio

![El PDF de la factura: los datos del negocio, la dirección del cliente, las líneas de dos proyectos y un gasto, el subtotal, el total y el importe pendiente](/assets/blog/timepaid/invoice-pdf-es.webp)

Exportar PDF guarda la factura con tu logotipo, tus datos, los del cliente, las líneas, los impuestos y los totales, y la abre en tu visor de PDF. **Enviar** guarda el PDF, abre un correo nuevo en tu propia aplicación de correo con el asunto y el mensaje ya escritos, y te enseña el archivo en su carpeta para que lo adjuntes. Nada pasa por un servidor mío, porque no lo hay.

Cada cliente tiene su idioma de documentos. Si tienes un cliente en España y otro en Estados Unidos, el primero recibe facturas, presupuestos y correos en español y el segundo en inglés, desde la misma aplicación.

### 4. Registra los cobros y haz seguimiento

![Facturas: la lista con el estado, el vencimiento y el importe pendiente de cada factura](/assets/products/timepaid/invoices.es.png)

Cuando llega el dinero, **Registrar pago** en la factura. Los pagos parciales no son problema: la factura muestra lo pagado y lo pendiente, y queda pagada cuando los pagos llegan al total. Las facturas vencidas destacan en la lista y en Inicio, así que el seguimiento no depende de tu memoria.

Los presupuestos funcionan igual: lo envías en PDF, lo marcas como aceptado y lo conviertes en factura en un paso. La factura guarda una referencia al presupuesto para que tu cliente pueda relacionar los dos.

### 5. Sabe cómo vas

![Informes: horas por cliente y proyecto de este mes, con columnas de facturable y sin facturar](/assets/products/timepaid/reports.es.png)

**Informes** muestra las horas por cliente y proyecto, los ingresos por mes (facturado y cobrado) y las facturas pendientes agrupadas por antigüedad, para cualquier periodo. Cualquier informe, o todos tus datos, se exporta a CSV para tu gestoría o tu propia hoja de cálculo.

Cada cliente tiene su página con sus proyectos, tarifas y trabajo sin facturar, y pestañas para su tiempo, sus facturas y sus presupuestos.

![La página de un cliente con sus proyectos, tarifas, horas e importes sin facturar](/assets/products/timepaid/client.es.png)

### Tus datos, a salvo

Como todo vive en tu PC, protegerlo también es tarea de la aplicación. Timepaid hace copias de seguridad automáticas de su base de datos en tu carpeta Documentos, guarda una copia extra antes de que una actualización cambie tus datos y restaura cualquier copia con un clic. Tus datos nunca quedan bloqueados: durante la prueba, después de ella o tras comprarla, puedes exportarlo todo.

Timepaid está en español e inglés, tiene tema claro y oscuro, se puede usar entera con el teclado (Ctrl+K abre una paleta de comandos para ir a cualquier página, lanzar acciones o buscar clientes y facturas) y es compatible con lectores de pantalla.

Una cosa que no hace, a propósito: Timepaid genera facturas, pero no las presenta ante Hacienda ni ante ningún otro organismo, y no sustituye a tu gestor. Los tipos de impuesto son genéricos: configuras los que te correspondan.

## Cómo está construida

Esta parte es para desarrolladores. Timepaid es una aplicación nativa de Windows, no una web metida en una ventana.

### Las piezas

- **Interfaz:** WinUI 3 sobre Windows App SDK, .NET 10, C# con tipos de referencia anulables y los avisos tratados como errores.
- **Estructura:** MVVM con CommunityToolkit.Mvvm e inyección de dependencias con Microsoft.Extensions.Hosting.
- **Datos:** EF Core con SQLite, un archivo de base de datos por instalación.
- **PDF:** QuestPDF, con su licencia Community.
- **Pruebas:** xUnit, con aserciones normales.

La solución está separada en capas, con las dependencias apuntando hacia dentro:

```text
Desktop (WinUI 3)  →  Data (EF Core, SQLite)  →  Core (dominio, dinero, reglas)
                   →  Pdf (QuestPDF)          →  Core
```

**Core** contiene las reglas de negocio: los cálculos de importes e impuestos, los estados de facturas y presupuestos, la numeración, la conversión de presupuesto a factura e incluso la regla de qué botón de una página es el siguiente paso. No depende de EF Core, de la interfaz ni de la librería de PDF, y una prueba de arquitectura rompe la compilación si alguna vez lo hace. Los view models solo llaman a servicios de aplicación y dan formato a los resultados; ningún view model toca el DbContext. Mantener Core libre de Windows fue en parte por las pruebas y en parte porque más adelante quiero una app para el móvil que reutilice las mismas reglas.

### Sin conexión, de verdad

«Funciona sin conexión» es fácil de decir y fácil de romper más adelante con un inocente paquete de analíticas. Timepaid no tiene telemetría, ni servicio de informes de errores, ni comprobación de actualizaciones. La aplicación no hace ninguna llamada de red por su cuenta. Las compras pasan por la ventana de la propia Microsoft Store, y la licencia se lee de Windows, que la guarda en el PC, así que hasta la comprobación de la prueba funciona sin conexión.

La consecuencia es que la aplicación asume las tareas que normalmente haría un servidor, empezando por las copias de seguridad. Se hacen con la API de copia en caliente de SQLite mientras la aplicación está abierta, se escriben primero en un archivo temporal y se renombran al terminar, así que un fallo a medias nunca deja una copia rota. Antes de que un arranque aplique migraciones a datos existentes, se guarda otra copia que no se borra nunca. Restaurar comprueba el archivo antes de usarlo: integridad, las tablas esperadas, que no lo haya creado una versión más nueva de la aplicación y que no tenga triggers ni vistas, para que un archivo manipulado no pueda ejecutar SQL más tarde.

### El dinero es `decimal`, y siempre lleva su moneda

La regla es sencilla: el dinero es `decimal`, nunca `double`, y un importe siempre va acompañado de su código de moneda ISO 4217. Un `Money` no se puede sumar a otro en una moneda distinta, y los informes nunca suman monedas diferentes; si tienes clientes en dólares y en euros, ves dos totales.

El redondeo sigue la unidad mínima de cada moneda (dos decimales en la mayoría, cero en el yen, tres en el dinar kuwaití) con `MidpointRounding.AwayFromZero`. El orden también está fijado:

1. Base de la línea = cantidad × precio unitario, redondeado.
2. Impuesto de la línea = base × tipo, redondeado, línea a línea.
3. Totales de la factura = sumas de las líneas ya redondeadas.

El orden importa más de lo que parece. Imagina tres líneas de 12,25 € con un impuesto del 10 %. Línea a línea, 1,225 se redondea a 1,23, así que el impuesto total es 3,69 €. Si se calcula sobre la base total, 3,675 se redondea a 3,68 €. Las dos cuentas tienen su lógica, pero solo una permite sumar las líneas de la página y obtener el total que aparece debajo. Timepaid redondea por línea, cada importe de una factura es la suma de los de arriba, y cualquier cambio en un cálculo va acompañado de pruebas para los casos límite del redondeo.

SQLite no tiene tipo decimal, así que los importes se guardan como texto, que es exacto, y las sumas se hacen en memoria en C#, no en SQL. Con el volumen de datos de un autónomo, eso no cuesta nada.

### Las facturas emitidas no cambian

Un borrador es un documento de trabajo: cambian las líneas, las fechas y las notas, y se guarda mientras escribes. Emitirlo es una puerta de un solo sentido. En ese momento la factura guarda una copia de tus datos, los del cliente y sus totales, y a partir de ahí solo pueden cambiar su estado y sus pagos. Si un cliente cambia de dirección el año que viene, la factura de este año sigue mostrando la dirección a la que se envió. Una factura emitida por error se puede anular: conserva su número, se imprime como ANULADA, deja de contar como ingreso y su tiempo vuelve a estar sin facturar para poder facturarlo de nuevo.

Con los registros de tiempo pasa lo mismo. Un registro que está en un borrador no se puede editar hasta quitarlo del borrador (su línea quedaría desfasada), y uno que está en una factura emitida queda bloqueado.

### El número se asigna al emitir

Los borradores no tienen número. El número sale de una serie en el momento de emitir, y el contador solo avanza. Así, borrar un borrador nunca deja un hueco en la numeración, que era la forma más habitual de liarla con los números en mis tiempos de hoja de cálculo. El prefijo puede incluir el año, como `FAC-{YYYY}-`, y entonces el contador vuelve a 1 con la primera factura del año nuevo. Los presupuestos tienen su propia serie y reciben el número cuando se envían.

### Un modelo de datos preparado para sincronizar

La primera versión es solo para escritorio, pero más adelante me gustaría añadir una copia en la nube y una sincronización entre dispositivos, opcionales y cifradas de extremo a extremo. Añadir sincronización a una base de datos que no se diseñó para ello suele obligar a migrar los datos de todo el mundo, así que hay unas pocas reglas que se cumplen desde la primera migración:

- **Los identificadores son GUID creados en código** (`Guid.CreateVersion7()`, ordenados en el tiempo y amables con los índices de SQLite), nunca claves autoincrementales. Dos dispositivos pueden crear filas sin conexión sin chocar.
- **Nada se borra de verdad.** Borrar rellena `DeletedAt`, y un filtro global de consultas oculta esas filas.
- **Cada fila sincronizable tiene `CreatedAt`, `UpdatedAt`, `DeletedAt`, `DeviceId` y `Version`.** Un interceptor de EF Core los rellena al guardar y escribe una fila en `ChangeLog` por cada cambio, en la misma transacción.
- **Las horas se guardan en UTC**, y los registros de tiempo también guardan su desfase horario local, para que «martes a las 9:00» signifique lo mismo en cualquier dispositivo.
- **Los ajustes de cada equipo** (tema, detección de inactividad, carpeta de copias) van en un archivo JSON junto a la base de datos, no dentro, para que nunca se sincronicen por error.

Hoy nada de esto se ve. Está ahí para que, si llega la sincronización, se pueda añadir sin tocar los datos de nadie.

### Los PDF, en dos pasos

Las facturas y los presupuestos se generan en dos pasos. Un `PdfModelBuilder` convierte la factura en texto listo para mostrar (fechas e importes con formato, etiquetas en el idioma del cliente), y ese paso es C# normal con pruebas unitarias. Una clase aparte convierte ese modelo en un documento de QuestPDF. La mayoría de los errores están en el primer paso, así que también la mayoría de las pruebas, y el código de maquetación se queda pequeño. Los PDF usan la fuente Lato que incluye QuestPDF, así que se ven igual en cualquier PC.

### Diseño

El diseño visual se llama, internamente, Quiet Glass: materiales nativos de Windows usados con moderación (Mica detrás de la ventana, una sola capa de cristal para la barra de título y la navegación, superficies opacas para el contenido), Segoe UI Variable para no tener que distribuir ni licenciar ninguna fuente, y cifras tabulares allí donde los números se alinean. El verde azulado de la marca solo aparece donde significa algo: la acción principal de la página, la selección y un temporizador en marcha. Cada página de documento tiene un único botón destacado, y siempre es el siguiente paso (Emitir, luego Enviar, luego Registrar pago); esa regla vive en Core, con pruebas. Los colores tienen el contraste comprobado, los estados nunca dependen solo del color y el modo de contraste alto usa los colores del sistema.

### MSIX y Microsoft Store

La aplicación se empaqueta como MSIX directamente desde el proyecto de WinUI, con el Windows App SDK incluido (autocontenida), para x64 y ARM64. Funciona en Windows 10 versión 2004 o posterior y en Windows 11. Cada arquitectura tiene su `.msixupload`, generado por un único script, y los dos van en el mismo envío.

Algunas cosas que aprendí por el camino:

- **Primero, WACK.** El Windows App Certification Kit instala el paquete y le pasa una batería de comprobaciones. Necesita el modo de desarrollador o un paquete firmado con un certificado de confianza en el PC. Timepaid lo pasó; dos pruebas opcionales dieron avisos que no requieren cambios, ambos causados por el propio Windows App SDK y por lanzar procesos normales de una app de confianza plena (abrir el Explorador, el correo o reiniciar tras una restauración).
- **runFullTrust es una capacidad restringida.** Una aplicación WinUI 3 empaquetada se ejecuta con confianza plena, así que su manifiesto declara la capacidad restringida `runFullTrust`. Las capacidades restringidas se revisan al enviar la aplicación, y el envío tiene que explicar por qué la necesita.
- **La licencia de prueba.** Los días de prueba (ahora 30) se configuran en Partner Center, no en el código, así que cambiarlos no necesita una nueva versión. La aplicación lee la licencia de la Store con `Windows.Services.Store`. Durante la prueba, un aviso pequeño muestra los días que quedan y un botón Comprar. Cuando termina, solo se abre una página de «prueba terminada» con Comprar, Exportar todos los datos y Abrir la carpeta de copias: no se borra ni se bloquea nada, y al comprar la aplicación se abre con normalidad. Si el servicio de licencias falla, la aplicación lo registra y la da por comprada antes que dejar fuera a alguien que ha pagado. La regla es una pequeña función en Core, con pruebas.
- **La ficha de la Store también es trabajo.** Dos idiomas (el paquete declara inglés y español, así que Partner Center pide las dos fichas), capturas en cada idioma, una política de privacidad publicada, el cuestionario de clasificación por edades y una categoría. Las capturas salen de una herramienta de datos de demostración que forma parte de la solución, así que se pueden repetir tras cada cambio de interfaz sin escribir datos falsos a mano.

## Lecciones aprendidas

**1. Decide las reglas de los datos antes de la primera migración.** Claves GUID, borrado lógico, fechas en UTC y un registro de cambios cuestan poco el primer día y mucho después. Aún no necesito sincronizar, pero me alegro de no tener que migrar los datos de nadie para conseguirlo.

**2. Pon por escrito qué significa «sin conexión».** «Ninguna llamada de red» resultó necesitar una nota al pie: la aplicación no hace ninguna por su cuenta, pero la compra pasa por la Store. Escribirlo así de preciso es lo que hace que siga siendo verdad, y es lo que dice la política de privacidad.

**3. Dónde viven los datos decide dónde van las copias.** Mi primera opción guardaba las copias junto a la base de datos, en la carpeta de datos de la aplicación. Luego caí en que desinstalar una aplicación empaquetada borra esa carpeta, y las copias con ella. Ahora van a Documentos, que además suele estar sincronizada fuera del PC con las herramientas del propio usuario.

**4. Algunos controles trabajan con `double`.** El NumberBox de WinUI guarda su valor como `double`, que no sirve para dinero. Los campos de importes son cuadros de texto que se interpretan como `decimal` con la configuración regional actual; el NumberBox solo se usa para números enteros, como días.

**5. Los atajos de teclado no se paran con los diálogos.** Los aceleradores de página siguen funcionando con un diálogo modal abierto, así que Ctrl+T podía parar el temporizador detrás de un diálogo. Ahora la ventana principal ignora sus atajos mientras hay un diálogo abierto.

**6. Mide el diseño con el espacio que de verdad tienes.** Las columnas adaptables de las tablas medían al principio el ancho de la ventana, y con el panel de navegación desplegado las columnas flexibles se quedaban en nada. Ahora miden el área de contenido.

**7. Revisa tus dependencias nativas indirectas.** La librería nativa de SQLite que EF Core traía por defecto tenía un aviso de seguridad publicado. Referenciar directamente un paquete más nuevo lo resolvió, pero solo lo encontré porque lo busqué.

**8. La publicación en la Store dio más sorpresas que el código.** El empaquetado, la certificación, las licencias, dos fichas y una política de privacidad llevaron más tiempo del previsto. Empezar con Partner Center antes, en paralelo con las últimas funciones, me habría ahorrado días.

**9. Haz los datos de demostración con una herramienta, no a mano.** Una pequeña aplicación de consola que llena una carpeta vacía con los clientes, proyectos, horas y facturas de un autónomo inventado se ha pagado sola muchas veces: las capturas de la Store, el vídeo de este artículo y cada prueba manual con una base de datos vacía o llena.

## Pruébala

Timepaid cuesta 24,99 € en un pago único, con 30 días de prueba gratis. Por ahora no está disponible en España ni en Latinoamérica. Todo lo que introduzcas durante la prueba se conserva al comprarla, y puedes exportar tus datos cuando quieras, en la prueba o no.

- **Descárgala:** [Timepaid en Microsoft Store](https://apps.microsoft.com/detail/9NSXKK4JMT93)
- **Detalles, capturas y la política de privacidad:** [la página de Timepaid en esta web](/es/products/timepaid/)
- **Preguntas o ideas:** support@m-saeed.dev

Si eres autónomo y todavía facturas con una hoja de cálculo, me gustaría saber qué echas en falta para tu forma de facturar. Y si eres desarrollador y estás pensando en publicar una aplicación de escritorio: todavía se puede hacer algo pequeño, venderlo una vez y dejar los datos de tus usuarios donde tienen que estar.
