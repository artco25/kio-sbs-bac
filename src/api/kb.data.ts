// Base de conocimiento del asesor de IA (RAG). Generada a partir del contenido real del sitio de ARTIX
// (servicios, KIO SBS, preguntas frecuentes). El asesor SOLO afirma lo que está aquí; para actualizarla, regenerar este archivo.
export type KbChunk = { id: string; title: string; text: string };
export const KB: KbChunk[] = [
 {
  "id": "artix:quienes",
  "title": "Quiénes somos",
  "text": "ARTIX es una empresa colombiana de software. Diseña y construye ERP, CRM, integraciones y automatizaciones que se adaptan a cómo trabaja cada empresa. Tiene proyectos ejecutados en México y Colombia y atiende al resto de Latinoamérica de forma remota. También creó KIO SBS, un sistema para negocios con punto de venta, inventario y finanzas."
 },
 {
  "id": "artix:paises",
  "title": "Países y requisitos fiscales",
  "text": "Colombia: software a la medida, ERP, CRM e integraciones, con facturación electrónica de la DIAN y nómina colombiana. México: software a la medida, ERP, CRM y CFDI con los requisitos fiscales del SAT. Si la empresa está en otro país de Latinoamérica, ARTIX también trabaja de forma remota."
 },
 {
  "id": "artix:proceso-contacto",
  "title": "Cómo empezar y cómo contactarnos",
  "text": "Cuando una persona cuenta su caso, el equipo lo revisa y lo entiende, sin respuestas genéricas automatizadas. Responden por WhatsApp con una primera respuesta concreta y, si tiene sentido, se agenda una conversación sin compromiso. WhatsApp: +57 304 303 2354. También se puede usar el formulario de contacto de artixco.tech o el botón «Quiero una propuesta»."
 },
 {
  "id": "artix:precios",
  "title": "Precios y cotización",
  "text": "ARTIX no publica precios en el sitio. KIO SBS tiene una versión gratis (sin tarjeta) para probar y, cuando el negocio crece, se arma un plan a la medida que se cotiza sin compromiso. Los proyectos a la medida (ERP, CRM, integraciones, automatizaciones, apps, datos e IA) se cotizan según el alcance después de entender el caso. Nunca se debe inventar un precio ni un plazo: un asesor humano da la cotización."
 },
 {
  "id": "artix:negocios",
  "title": "Negocios para los que sirve KIO SBS",
  "text": "KIO SBS está pensado para tiendas y minimercados, bodegas (con WMS y app Zebra para la operación de bodega), salones de belleza (agenda, reservas y caja), restaurantes, ferreterías, clínicas veterinarias y puestos de comida. Funciona en computadores sencillos con Linux o Windows y desde el navegador."
 },
 {
  "id": "artix:privacidad",
  "title": "Datos personales",
  "text": "El sitio solo guarda un perfil de navegación si la persona acepta las cookies. Los datos de contacto (nombre, correo, teléfono) solo se guardan si la persona los deja en un formulario o en el chat, y se usan para responderle y enviarle una propuesta. Las campañas o novedades solo se envían a quien lo acepta de forma expresa. La persona puede pedir que se borren sus datos. No se piden ni se aceptan cédulas, tarjetas ni contraseñas."
 },
 {
  "id": "kio:resumen",
  "title": "KIO SBS: qué es",
  "text": "KIO SBS es el sistema para negocios de Colombia y Centroamérica: caja, inventario, cartera, gastos y nómina en un solo lugar. Sigue vendiendo aunque se caiga el internet. Es un producto de ARTIX. Resuelve tres problemas típicos: cajas que no cuadran, inventario a ojo e internet que falla."
 },
 {
  "id": "kio:pos",
  "title": "KIO SBS: punto de venta",
  "text": "Punto de venta rápido: escanea el código de barras, cobra con varios medios de pago, vende a crédito y atiende domicilios y recaudos. Modo claro u oscuro. Cada venta, abono y salida de dinero queda registrada y se arquea al cierre."
 },
 {
  "id": "kio:inventario",
  "title": "KIO SBS: inventario",
  "text": "Inventario por sedes y bodegas: existencias en tiempo real, kardex, requisiciones entre bodegas y alertas de stock mínimo. Permite ver existencias por sede y bodega para no pedir de más ni quedarse sin lo que más se vende."
 },
 {
  "id": "kio:cartera",
  "title": "KIO SBS: ventas, pedidos y cartera",
  "text": "Ventas, pedidos y cartera: controla quién debe, registra abonos con recibos de caja y muestra la cartera vencida de un vistazo."
 },
 {
  "id": "kio:caja-finanzas",
  "title": "KIO SBS: caja y finanzas",
  "text": "Caja y finanzas: apertura y cierre de caja, arqueos, caja menor, gastos con aprobación e informes de ventas y utilidad."
 },
 {
  "id": "kio:nomina",
  "title": "KIO SBS: nómina y personal",
  "text": "Nómina y personal: empleados, novedades, vacaciones y permisos, y liquidación con los parámetros de nómina de Colombia 2026 (SMMLV, auxilio de transporte, aportes)."
 },
 {
  "id": "kio:permisos",
  "title": "KIO SBS: usuarios y permisos",
  "text": "Usuarios y permisos: cada persona ve solo lo suyo, con roles personalizados y módulos por suite; cada caja queda registrada y controlada. Se pueden controlar varias cajas y sedes."
 },
 {
  "id": "kio:offline",
  "title": "KIO SBS: funciona sin internet",
  "text": "KIO SBS guarda todo en el equipo de la caja y se sincroniza solo con la nube. Si la conexión se cae se sigue vendiendo y cobrando, y cuando vuelve se actualizan todas las cajas y el panel web. Sincronización automática cada 90 segundos, actualizaciones de la app sin intervenir y datos siempre respaldados en la nube."
 },
 {
  "id": "kio:region",
  "title": "KIO SBS: región y moneda",
  "text": "Hecho para Colombia y Centroamérica: moneda configurable (COP, USD, GTQ, HNL, NIO, CRC, PAB y más), todo el sistema y el soporte en español, diseño offline-first para zonas con internet irregular, nómina de Colombia con parámetros 2026, equipos accesibles y acompañamiento para configurar, cargar el catálogo y capacitar al equipo."
 },
 {
  "id": "kio:equipos",
  "title": "KIO SBS: equipos y app móvil",
  "text": "El panel web funciona en cualquier navegador, también en el del celular. La app de caja está disponible para Linux; para Windows está en camino. La app móvil (Google Play y App Store) llegará pronto: mientras tanto el panel funciona completo desde el navegador del celular."
 },
 {
  "id": "kio:gratis",
  "title": "KIO SBS: versión gratis",
  "text": "La versión gratis da acceso a la demo con el panel web de KIO SBS para explorar caja, inventario, ventas y reportes. Es sin tarjeta de crédito, sin instalar nada y se crea la cuenta en un minuto."
 },
 {
  "id": "kio:plan-a-medida",
  "title": "KIO SBS: plan a tu medida",
  "text": "Cuando el negocio crece se arma un plan a la medida: más cajas, sedes y usuarios; los módulos que se necesitan (inventario, cartera, nómina); app de escritorio para las cajas; y configuración, carga de datos y capacitación. Se cotiza sin compromiso hablando con un asesor."
 },
 {
  "id": "kio:ayuda",
  "title": "KIO SBS: acompañamiento",
  "text": "ARTIX acompaña a configurar el sistema, cargar el catálogo y capacitar al equipo, con soporte en español por WhatsApp."
 },
 {
  "id": "erp:resumen",
  "title": "ERP KIO",
  "text": "ERP KIO. Planificación, inventario, facturación y producción en un solo sistema, con la lógica de tu negocio y no la del fabricante. Los ERP del mercado obligan a reorganizar los procesos para encajar en el software. KIO nació para que pase al revés: la herramienta se acomoda a tu operación, con tus nombres, tus estados y tus reglas."
 },
 {
  "id": "erp:problema",
  "title": "ERP KIO: problema que resuelve",
  "text": "ERP KIO. El software te está obligando a cambiar cómo trabajas. Cuando el ERP estándar obliga a registrar todo igual, aparecen los campos que nadie llena, los reportes que nadie entiende y el trabajo real termina en una hoja de cálculo aparte. La información queda partida entre el sistema oficial y las tablas que el equipo se inventó para sobrevivir."
 },
 {
  "id": "erp:entregables",
  "title": "ERP KIO: qué construimos",
  "text": "ERP KIO. Qué construimos: Inventario y almacén (Existencias por bodega, lote y ubicación, con kardex, ajustes, mermas y el control de mínimos que dispara la reposición.) Compras, ventas y cuentas por cobrar (Órdenes, despachos, facturas y cartera con estados configurables, y su conciliación con tu contabilidad.) Producción y costing (Órdenes de producción, consumo de insumos, horas de trabajo y cálculo de costo real por producto o por orden.) Trazabilidad y auditoría (Cada cambio queda registrado con usuario, fecha y valor anterior. Sabes quién movió qué y por qué.)"
 },
 {
  "id": "erp:proceso",
  "title": "ERP KIO: cómo trabajamos",
  "text": "ERP KIO. Cómo lo construimos: 1. Levantamiento del proceso: Documentamos cómo operas hoy, incluidos los pasos que hoy no están en ningún sistema. De ahí sale el alcance real. 2. Modelo de datos y prototipos: Definimos entidades, estados y permisos, y revisamos pantallas antes de programar. Ves el sistema antes de que exista el código. 3. Construcción por módulos: Entregamos por bloques funcionales que puedes empezar a usar. No esperamos al final para que pruebes nada. 4. Puesta en marcha y acompañamiento: Migramos tu información, capacitamos a cada área y quedamos disponibles mientras el equipo se vuelve autónomo."
 },
 {
  "id": "erp:tecnologia",
  "title": "ERP KIO: tecnología",
  "text": "ERP KIO. Tecnologías: React, Node.js, PostgreSQL, Redis, Docker."
 },
 {
  "id": "erp:resultados",
  "title": "ERP KIO: resultados",
  "text": "ERP KIO. Lo que cambia en tu operación: Una sola fuente de inventario, cartera y producción, en lugar de varias tablas y cuadernos.; Reportes que salen del sistema y no de una reconstrucción manual cada mes.; Auditoría de cada movimiento crítico, con responsable y fecha.."
 },
 {
  "id": "erp:faq1",
  "title": "ERP KIO: ¿Cuánto tarda un ERP a la medida?",
  "text": "Pregunta: ¿Cuánto tarda un ERP a la medida? Respuesta: Depende del alcance, no de la tecnología. Un primer módulo usable suele entregarse en semanas, y el sistema completo crece por bloques junto con tu operación. En la primera reunión definimos un alcance cerrado y un calendario antes de empezar."
 },
 {
  "id": "erp:faq2",
  "title": "ERP KIO: ¿Qué pasa con el ERP que ya tenemos?",
  "text": "Pregunta: ¿Qué pasa con el ERP que ya tenemos? Respuesta: Se integra. Nuestro ERP convive con el sistema contable o de producción que ya usas: el sistema existente sigue siendo la fuente de verdad donde tenga sentido, y el nuestro concentra la operación que hoy está dispersa."
 },
 {
  "id": "erp:faq3",
  "title": "ERP KIO: ¿Quién es dueño del sistema?",
  "text": "Pregunta: ¿Quién es dueño del sistema? Respuesta: Tú. El código, la base de datos y la infraestructura quedan a tu nombre. No quedas atrapado con un proveedor: si algún día decides moverlo, se puede mover."
 },
 {
  "id": "crm:resumen",
  "title": "CRM Sedna",
  "text": "CRM Sedna. Pipeline, clientes, contratos y cobranza conectados con lo que vendes, sin módulos opcionales que pagas y no usas. Un CRM no sirve si nadie lo llena. Sedna se conecta con tu operación real —facturación, inventario, soporte— para que registrar una venta no sea un trámite aparte, sino la consecuencia natural de haber vendido. Va en v0 porque todavía lo estamos afinando con operaciones reales."
 },
 {
  "id": "crm:problema",
  "title": "CRM Sedna: problema que resuelve",
  "text": "CRM Sedna. Tu información comercial está dispersa y desactualizada. La oportunidad vive en el correo de alguien, el cliente en una hoja compartida y el cobro en la cabeza del vendedor. Nadie tiene la foto completa, y cuando alguien falta la información se pierde junto con la relación."
 },
 {
  "id": "crm:entregables",
  "title": "CRM Sedna: qué construimos",
  "text": "CRM Sedna. Qué construimos: Pipeline de ventas (Etapas, probabilidades, responsables y alertas de seguimiento que coinciden con cómo vende tu equipo, no con una plantilla genérica.) Ficha 360 del cliente (Historial completo, pedidos, facturas, saldo, garantías, visitas y oportunidades, en una sola pantalla.) Contratos y cartera (Contratos con vigencias y renovaciones, cartera por edad, promesas de pago y recordatorios automáticos.) Tableros y reportes (Conversión por vendedor y por canal, forecast de cierre y valor de la cartera, siempre al día.)"
 },
 {
  "id": "crm:proceso",
  "title": "CRM Sedna: cómo trabajamos",
  "text": "CRM Sedna. Cómo lo construimos: 1. Mapeo del proceso comercial: Revisamos cómo se captura una venta hoy, de punta a punta, y dónde se pierde información. 2. Modelo de datos y roles: Definimos clientes, contactos, oportunidades y permisos por perfil, sobre lo que realmente vas a medir. 3. Integración con la operación: El CRM se conecta con facturación e inventario para que el dato nazca una sola vez y circule solo. 4. Adopción y seguimiento: Entrenamos al equipo comercial y medimos uso real. Un CRM que nadie llena se abandona en dos meses."
 },
 {
  "id": "crm:tecnologia",
  "title": "CRM Sedna: tecnología",
  "text": "CRM Sedna. Tecnologías: React, Node.js, PostgreSQL, APIs REST, Webhooks."
 },
 {
  "id": "crm:resultados",
  "title": "CRM Sedna: resultados",
  "text": "CRM Sedna. Lo que cambia en tu operación: El equipo comercial trabaja sobre la misma información que administración y operación.; Cobros y renovaciones con seguimiento, en lugar de depender de que alguien se acuerde.; Forecast de ventas con datos reales, no con estimaciones de memoria.."
 },
 {
  "id": "crm:faq1",
  "title": "CRM Sedna: ¿Por qué un CRM propio y no uno en la nube?",
  "text": "Pregunta: ¿Por qué un CRM propio y no uno en la nube? Respuesta: Un CRM en la nube bien elegido puede servir. Lo construimos propio cuando tu operación tiene reglas que el producto no permite adaptar, cuando necesitas que los datos vivan en tu infraestructura, o cuando el costo por usuario ya supera lo razonable."
 },
 {
  "id": "crm:faq2",
  "title": "CRM Sedna: ¿Se integra con nuestro ERP?",
  "text": "Pregunta: ¿Se integra con nuestro ERP? Respuesta: Sí, es parte del diseño. El CRM registra la relación comercial y la operación aporta pedidos, facturas y saldos, de modo que ambas vistas quedan sincronizadas sin doble digitación."
 },
 {
  "id": "crm:faq3",
  "title": "CRM Sedna: ¿Cuánto cuesta mantenerlo?",
  "text": "Pregunta: ¿Cuánto cuesta mantenerlo? Respuesta: Como cualquier sistema a la medida, el costo real está en el desarrollo inicial y en el acompañamiento, no en licencias mensuales por usuario. Te entregamos una estimación cerrada al definir el alcance."
 },
 {
  "id": "automatizaciones-n8n:resumen",
  "title": "Automatizaciones n8n",
  "text": "Automatizaciones n8n. Conectamos las herramientas que ya usas y dejamos de Repetir tareas: pedidos que se registran solos, correos que se envían solos, alertas que llegan antes del problema. Cada persona que copia datos entre dos sistemas, reenvía el mismo correo o revisa a mano un panel está haciendo un trabajo que una máquina hace mejor. Con n8n conectamos tus herramientas y dejamos la tarea escrita una sola vez."
 },
 {
  "id": "automatizaciones-n8n:problema",
  "title": "Automatizaciones n8n: problema que resuelve",
  "text": "Automatizaciones n8n. Tu equipo dedica horas a copiar información de un sistema a otro. El pedido entra en el e-commerce y alguien lo digita en el ERP. La factura se genera y alguien la copia a una hoja de cálculo. El cliente escribe y alguien actualiza tres registros a mano. Son tareas mecánicas, pero ocupan a las personas que deberían estar pensando."
 },
 {
  "id": "automatizaciones-n8n:entregables",
  "title": "Automatizaciones n8n: qué construimos",
  "text": "Automatizaciones n8n. Qué automatizamos: Sincronización entre sistemas (Datos que viajan de un lado a otro de forma continua y sin intervención: productos, precios, stock, clientes y estados.) Disparadores y reglas (Cuando ocurre algo, la acción se ejecuta sola. Pedido pagado, stock bajo, cliente inactivo, factura vencida.) Notificaciones y alertas (Correos, mensajes y avisos internos con la información que la persona necesita para decidir, en el canal donde ya trabaja.) Procesos documentales (Generación de documentos, de facturas y reportes programados, y archivado automático de lo que ya no se usa.)"
 },
 {
  "id": "automatizaciones-n8n:proceso",
  "title": "Automatizaciones n8n: cómo trabajamos",
  "text": "Automatizaciones n8n. Cómo lo hacemos: 1. Mapa de procesos repetitivos: Identificamos qué tareas se repiten, con qué frecuencia y qué errores producen. A veces la mejor automatización es eliminar el proceso. 2. Diseño del flujo: Definimos disparadores, condiciones y acciones, y lo revisamos contigo antes de construirlo, para que se parezca a como trabajas. 3. Construcción y pruebas: Montamos el flujo en un ambiente de pruebas con datos reales anonimizados y lo probamos con los casos límite que importan. 4. Puesta en marcha y monitoreo: Lo dejamos corriendo, documentado y con alertas de fallo, para que sepas si algo deja de funcionar."
 },
 {
  "id": "automatizaciones-n8n:tecnologia",
  "title": "Automatizaciones n8n: tecnología",
  "text": "Automatizaciones n8n. Tecnologías: n8n, Node.js, PostgreSQL, Webhooks, REST APIs."
 },
 {
  "id": "automatizaciones-n8n:resultados",
  "title": "Automatizaciones n8n: resultados",
  "text": "Automatizaciones n8n. Lo que cambia en tu operación: Tareas que hoy consumen horas de tu equipo, ejecutándose solas y con el mismo criterio cada vez.; Menos errores de digitación, porque el dato se captura una vez y viaja solo.; Alertas que llegan en el momento en que algo requiere una decisión.."
 },
 {
  "id": "automatizaciones-n8n:faq1",
  "title": "Automatizaciones n8n: ¿Qué diferencia hay entre n8n y un RPA tradicional?",
  "text": "Pregunta: ¿Qué diferencia hay entre n8n y un RPA tradicional? Respuesta: Un RPA reproduce lo que una persona ve en pantalla y se rompe cuando alguien cambia un botón. n8n trabaja sobre las APIs y los datos de cada sistema, así que el flujo sigue funcionando aunque cambie la interfaz, y se puede versionar y auditar."
 },
 {
  "id": "automatizaciones-n8n:faq2",
  "title": "Automatizaciones n8n: ¿Necesito pagar licencias de n8n?",
  "text": "Pregunta: ¿Necesito pagar licencias de n8n? Respuesta: n8n puede instalarse en tu propia infraestructura, y en muchos casos no requiere costo de licencia. Cuando el volumen o las condiciones lo justifican, se puede elegir la versión alojada. Te decimos cuál te conviene en la primera reunión."
 },
 {
  "id": "automatizaciones-n8n:faq3",
  "title": "Automatizaciones n8n: ¿Qué pasa si se cae un sistema?",
  "text": "Pregunta: ¿Qué pasa si se cae un sistema? Respuesta: Los flujos quedan en cola y reintentan solos cuando el sistema vuelve, y las ejecuciones fallidas se pueden revisar una por una. Diseñamos cada flujo para que un fallo no deje datos a medias."
 },
 {
  "id": "integraciones-siesa:resumen",
  "title": "Integraciones Siesa y ERP",
  "text": "Integraciones Siesa y ERP. Conectamos Siesa, Dynamics, SAP, Odoo y otros ERP con tu e-commerce, CRM y BI, para que la información deje de depender de exportaciones manuales. Integrar un ERP no es conectarlos: es acordar qué sistema es la fuente de cada dato y definir qué pasa cuando los dos discrepan. Eso lo diseñamos con tu equipo y lo dejamos funcionando."
 },
 {
  "id": "integraciones-siesa:problema",
  "title": "Integraciones Siesa y ERP: problema que resuelve",
  "text": "Integraciones Siesa y ERP. El ERP tiene la información, pero no la comparte. El precio y el stock viven en Siesa o en el ERP, y el e-commerce necesita ambos para vender. Mientras eso se resuelva con una exportación diaria a Excel, aparece la venta con el precio equivocado, el stock que no existe y la conciliación que alguien hace un viernes a las seis de la tarde."
 },
 {
  "id": "integraciones-siesa:entregables",
  "title": "Integraciones Siesa y ERP: qué construimos",
  "text": "Integraciones Siesa y ERP. Qué construimos: Sincronización de catálogo y precios (Productos, listas de precio, impuestos y promociones traveling desde el ERP hacia el e-commerce y los canales de venta.) Inventario en tiempo real (Las existencias que descuentan la venta son las que el ERP tiene registradas, no las de la última exportación.) Pedidos y facturación (Las ventas de los canales entran al ERP como pedido o factura, con la información completa del cliente, la dirección y el pago.) Maestros y clientes (Clientes, proveedores, parámetros y catálogos alineados entre sistemas, con reglas claras de prioridad ante un conflicto.)"
 },
 {
  "id": "integraciones-siesa:proceso",
  "title": "Integraciones Siesa y ERP: cómo trabajamos",
  "text": "Integraciones Siesa y ERP. Cómo lo hacemos: 1. Auditoría de sistemas y datos: Revisamos qué tiene cada sistema, con qué frecuencia se actualiza y dónde están los duplicados. Esa es la fuente de casi todos los errores. 2. Diseño de la integración: Definimos la fuente de verdad de cada dato, el flujo, la frecuencia y qué se hace cuando los sistemas no coinciden. 3. Construcción y conciliación: Implementamos y corremos pruebas con datos reales, comparando ambos sistemas hasta que los totales cuadran. 4. Monitoreo y mejora: El flujo queda monitoreado con avisos ante fallos, y se va ajustando a medida que cambian tus procesos."
 },
 {
  "id": "integraciones-siesa:tecnologia",
  "title": "Integraciones Siesa y ERP: tecnología",
  "text": "Integraciones Siesa y ERP. Tecnologías: Node.js, SQL Server, PostgreSQL, REST APIs, Webhooks, n8n."
 },
 {
  "id": "integraciones-siesa:resultados",
  "title": "Integraciones Siesa y ERP: resultados",
  "text": "Integraciones Siesa y ERP. Lo que cambia en tu operación: Ventas con el precio y el stock que tu ERP realmente tiene.; Una sola digitación del pedido: la venta nace donde el cliente compró y llega sola al ERP.; Menos conciliaciones manuales al cierre de cada mes.."
 },
 {
  "id": "integraciones-siesa:faq1",
  "title": "Integraciones Siesa y ERP: ¿Siesa tiene API?",
  "text": "Pregunta: ¿Siesa tiene API? Respuesta: Siesa expone sus datos por distintos mecanismos y esto varía según la versión y el producto contratado. En la revisión inicial confirmamos qué interfaces tienes disponibles y cuál es la vía más estable para tu caso, en lugar de asumirlo."
 },
 {
  "id": "integraciones-siesa:faq2",
  "title": "Integraciones Siesa y ERP: ¿Qué pasa con los datos que ya están mal?",
  "text": "Pregunta: ¿Qué pasa con los datos que ya están mal? Respuesta: Antes de integrar limpiamos lo que se puede corregir. Si hay datos que no sabemos interpretar, los dejamos marcados y visibles en lugar de convertirlos en un error silencioso que aparece tres meses después en un reporte."
 },
 {
  "id": "integraciones-siesa:faq3",
  "title": "Integraciones Siesa y ERP: ¿Y si cambio de ERP en el futuro?",
  "text": "Pregunta: ¿Y si cambio de ERP en el futuro? Respuesta: La integración se construye como una capa separada. Si más adelante cambias de ERP, se ajusta ese componente y el resto del sistema sigue igual. Nada queda atado a un solo fabricante."
 },
 {
  "id": "integraciones-ecommerce:resumen",
  "title": "Integraciones e-commerce",
  "text": "Integraciones e-commerce. Shopify, VTEX y Salesforce conectados con tu ERP, CRM y logística para vender en todos los canales sin duplicar información. Cada canal de venta que agregas multiplica el trabajo manual si no está conectado. Integramos tu tienda en línea, tu marketplace y tu CRM con el mismo backbone para que el pedido, el cliente y el stock se registren una sola vez."
 },
 {
  "id": "integraciones-ecommerce:problema",
  "title": "Integraciones e-commerce: problema que resuelve",
  "text": "Integraciones e-commerce. Cada canal es una isla y alguien hace de puente. La tienda en línea, el marketplace y el vendedor corporativo tienen sistemas distintos. El stock se actualiza a mano, el cliente se registra tres veces y cuando algo sale mal nadie sabe en cuál de los tres sistemas quedó la orden."
 },
 {
  "id": "integraciones-ecommerce:entregables",
  "title": "Integraciones e-commerce: qué construimos",
  "text": "Integraciones e-commerce. Qué construimos: Sincronización de productos y stock (Un solo catálogo y un solo inventario con reglas de prioridad claras entre canales, para no vender lo que no tienes.) Pedidos unificados (Las órdenes de todos los canales llegan centralizadas con su estado de pago, envío y trazabilidad, listos para facturar.) Clientes y CRM (El historial de compra alimenta a tu CRM, de modo que sabes qué compró cada cliente, cuándo y por qué canal.) Pagos y fulfillment (Conciliación con pasarelas de pago y actualización automática del estado del envío con la transportadora.)"
 },
 {
  "id": "integraciones-ecommerce:proceso",
  "title": "Integraciones e-commerce: cómo trabajamos",
  "text": "Integraciones e-commerce. Cómo lo hacemos: 1. Revisión de canales y sistemas: Inventariamos qué vendes, dónde y con qué sistema, y definimos cuál será la fuente de verdad de cada dato. 2. Diseño de la integración: Definimos el flujo completo del pedido, desde que el cliente paga hasta que la factura se emite. 3. Implementación por canal: Conectamos un canal a la vez y lo dejamos estable antes de pasar al siguiente, para no mezclar problemas. 4. Monitoreo y optimización: Seguimos el comportamiento de las integraciones y ajustamos tiempos y reglas según el volumen real."
 },
 {
  "id": "integraciones-ecommerce:tecnologia",
  "title": "Integraciones e-commerce: tecnología",
  "text": "Integraciones e-commerce. Tecnologías: Shopify API, VTEX API, Salesforce, Node.js, n8n, Webhooks."
 },
 {
  "id": "integraciones-ecommerce:resultados",
  "title": "Integraciones e-commerce: resultados",
  "text": "Integraciones e-commerce. Lo que cambia en tu operación: Un inventario compartido entre todos tus canales, sin sobreventa por desactualización.; Un solo lugar donde ver todas las órdenes y su estado de entrega.; Historial de compra del cliente disponible para el equipo comercial.."
 },
 {
  "id": "integraciones-ecommerce:faq1",
  "title": "Integraciones e-commerce: ¿Con qué plataformas trabajas?",
  "text": "Pregunta: ¿Con qué plataformas trabajas? Respuesta: Principalmente Shopify y VTEX para comercio electrónico, y Salesforce para gestión comercial. También integramos marketplaces y pasarelas de pago. Si usas otra plataforma, dinos cuál y la evaluamos."
 },
 {
  "id": "integraciones-ecommerce:faq2",
  "title": "Integraciones e-commerce: ¿Qué pasa con las comisiones de los marketplaces?",
  "text": "Pregunta: ¿Qué pasa con las comisiones de los marketplaces? Respuesta: Se registran como parte del pedido y se reflejan correctamente en la contabilidad. Cada canal tiene sus particularidades y el flujo de conciliación se ajusta a la realidad de tu operación."
 },
 {
  "id": "integraciones-ecommerce:faq3",
  "title": "Integraciones e-commerce: ¿Puedo empezar con un solo canal?",
  "text": "Pregunta: ¿Puedo empezar con un solo canal? Respuesta: Sí, y es lo que recomendamos. Empezamos con el canal que más te mueve, lo dejamos corriendo y estable, y luego replicamos el patrón hacia los demás."
 },
 {
  "id": "desarrollo-shopify:resumen",
  "title": "Desarrollo para Shopify",
  "text": "Desarrollo para Shopify. Tiendas, temas y apps propias sobre Shopify: rendimiento,Experiencia de compra y funciones que el tema estándar no resuelve. Shopify es una excelente base de comercio electrónico, pero trae límites. Cuando necesitas un flujo de compra particular, un catálogo complejo o un rendimiento que el tema no da, ahí es donde entramos."
 },
 {
  "id": "desarrollo-shopify:problema",
  "title": "Desarrollo para Shopify: problema que resuelve",
  "text": "Desarrollo para Shopify. La tienda vende bien pero el tema no acompaña. El tema contratado quedó corto: tarda en cargar, el flujo de compra tiene pasos de más, el checkout no se puede adaptar al negocio y cada cambio grande termina en alguien cobrando por algo que debería ser simple. Meanwhile el equipo comercial no puede ni cambiar un texto sin pedir permiso."
 },
 {
  "id": "desarrollo-shopify:entregables",
  "title": "Desarrollo para Shopify: qué construimos",
  "text": "Desarrollo para Shopify. Qué construimos: Tienda de alto rendimiento (Temas lijeros y optimizados, con imágenes y contenido cargados con criterio. Velocidad de carga que no pierde ventas por abandono.) Experiencia de compra a medida (Flujo de checkout adaptado a cómo compra tu cliente, con pagos, envíos y opciones de entrega que reflejan tu operación real.) Apps propias (Extensiones que resuelven lo que tu negocio necesita y el ecosistema no ofrece: reglas de precio, combos, pedidos especiales o procesos propios.) Headless y rendimiento extremo (Cuando el tema no da la talla, movemos la experiencia a una tienda propia con React y Shopify como motor de comercio.)"
 },
 {
  "id": "desarrollo-shopify:proceso",
  "title": "Desarrollo para Shopify: cómo trabajamos",
  "text": "Desarrollo para Shopify. Cómo lo hacemos: 1. Auditoría de la tienda actual: Medimos rendimiento, revisamos el flujo de compra y detectamos dónde se pierden carrito. Con datos, no con opiniones. 2. Diseño de la experiencia: Definimos cómo se ve y cómo se compra, con prototypes que revisas antes de que se programen. 3. Desarrollo y publicación: Construimos sobre el entorno de desarrollo de Shopify y publicamos sin romper lo que ya está en línea. 4. Optimización continua: Medimos el comportamiento real de la tienda y ajustamos lo que afecta las ventas, no lo que solo se ve más lindo."
 },
 {
  "id": "desarrollo-shopify:tecnologia",
  "title": "Desarrollo para Shopify: tecnología",
  "text": "Desarrollo para Shopify. Tecnologías: Liquid, Shopify API, React, TypeScript, Node.js."
 },
 {
  "id": "desarrollo-shopify:resultados",
  "title": "Desarrollo para Shopify: resultados",
  "text": "Desarrollo para Shopify. Lo que cambia en tu operación: Una tienda que carga rápido y un checkout que no pierde clientes en el camino.; Capacidad de cambiar la tienda sin depender de un tercero para cada texto.; Funciones propias del negocio disponibles para el equipo comercial, en el momento.."
 },
 {
  "id": "desarrollo-shopify:faq1",
  "title": "Desarrollo para Shopify: ¿Duplico la suscripción de Shopify con esto?",
  "text": "Pregunta: ¿Duplico la suscripción de Shopify con esto? Respuesta: No. El desarrollo ocurre sobre tu Shopify y sobre tu plan actual. Cuando el tema o las apps se quedan cortos,TX recurrimos a headless y Shopify queda como motor de catálogo, checkout y pagos, no como la interfaz."
 },
 {
  "id": "desarrollo-shopify:faq2",
  "title": "Desarrollo para Shopify: ¿Puedo editar el contenido sinprogramar?",
  "text": "Pregunta: ¿Puedo editar el contenido sinprogramar? Respuesta: Sí. Dejamos los textos, las imágenes y las secciones de la página editables desde el panel de Shopify, para que el equipo comercial trabaje con autonomía."
 },
 {
  "id": "desarrollo-shopify:faq3",
  "title": "Desarrollo para Shopify: ¿Qué pasa con mis apps actuales?",
  "text": "Pregunta: ¿Qué pasa con mis apps actuales? Respuesta: Las revisamos una por una. Las que aportan y funcionan se quedan, las que duplican algo que ya haces o que ralentizan la tienda se reemplazan. Te lo decimos con argumentos, no por cambiar de proveedor."
 },
 {
  "id": "desarrollo-apps:resumen",
  "title": "Desarrollo de apps",
  "text": "Desarrollo de apps. Aplicaciones móviles y de escritorio para tu equipo o tus clientes, con la capacidad de trabajar incluso sin conexión. Si tu operación se mueve en bodega, en la ruta o en obra, la conexión se cae y la app se queda en blanco. Construimos aplicaciones que siguen funcionando sin conexión y sincronizan cuando vuelve la señal."
 },
 {
  "id": "desarrollo-apps:problema",
  "title": "Desarrollo de apps: problema que resuelve",
  "text": "Desarrollo de apps. El trabajo de campo se frena cuando no hay señal. El operario anota en papel porque la app no funciona sin internet, y alguien se pasa la tarde transcribiendo. La visita se planifica en la oficina pero se ejecuta sin registro, y al final del día nadie sabe qué se hizo realmente."
 },
 {
  "id": "desarrollo-apps:entregables",
  "title": "Desarrollo de apps: qué construimos",
  "text": "Desarrollo de apps. Qué construimos: Apps móviles multiplataforma (Una sola base de código para Android e iOS, publicada en ambas tiendas, con el rendimiento de una app nativa.) Funcionamiento sin conexión (Los datos se guardan en el dispositivo y se sincronizan solos al recuperar la señal, sin duplicar registros.) Roles y trabajo en campo (Cada persona ve lo que le corresponde, registra su visita con fotos y firma, y trabaja con la información que necesita sin conexión.) Portal web instalable (Aplicaciones web que se instalan como app de escritorio, para equipos que necesitan estar dentro del sistema todo el día.)"
 },
 {
  "id": "desarrollo-apps:proceso",
  "title": "Desarrollo de apps: cómo trabajamos",
  "text": "Desarrollo de apps. Cómo lo hacemos: 1. Entender el trabajo real: Vamos al terreno y vemos cómo se trabaja hoy, con sus condiciones y sus limitaciones. Sin internet, sin luz, con guantes. 2. Prototipo en manos del usuario: Construimos un prototipo funcional y lo prueba quien lo va a usar. La interfaz se decide con uso, no con opiniones de una reunión. 3. Desarrollo y modo sin conexión: Implementamos la app, la sincronización y la resolución de conflictos entre el dispositivo y el servidor. 4. Publicación y seguimiento: Publicamos en las tiendas, monitoreamos el uso real y sacamos versiones con el uso de campo como criterio."
 },
 {
  "id": "desarrollo-apps:tecnologia",
  "title": "Desarrollo de apps: tecnología",
  "text": "Desarrollo de apps. Tecnologías: React Native, TypeScript, Expo, Node.js, PostgreSQL."
 },
 {
  "id": "desarrollo-apps:resultados",
  "title": "Desarrollo de apps: resultados",
  "text": "Desarrollo de apps. Lo que cambia en tu operación: El registro de la visita o del inventario ocurre donde pasa, en el momento.; Menos horas dedicadas a transcribir papel a sistema.; Información de campo disponible en el sistema el mismo día, no tres días después.."
 },
 {
  "id": "desarrollo-apps:faq1",
  "title": "Desarrollo de apps: ¿Hacen apps nativas o multiplataforma?",
  "text": "Pregunta: ¿Hacen apps nativas o multiplataforma? Respuesta: Multiplataforma, con una sola base de código que funciona en Android e iOS. Cuando una función exige el máximo del hardware, se desarrolla ese módulo de forma nativa y el resto sigue siendo compartido."
 },
 {
  "id": "desarrollo-apps:faq2",
  "title": "Desarrollo de apps: ¿La app funciona sin internet?",
  "text": "Pregunta: ¿La app funciona sin internet? Respuesta: Sí, es un requisito que consideramos en el diseño, no un extra. La app guarda el trabajo en el dispositivo y sincroniza sola cuando vuelve la conexión, resolviendo los conflictos con reglas claras."
 },
 {
  "id": "desarrollo-apps:faq3",
  "title": "Desarrollo de apps: ¿Cuánto tarda una app?",
  "text": "Pregunta: ¿Cuánto tarda una app? Respuesta: Depende del alcance. Un prototipo funcional para validar la idea se entrega rápido; una app completa con modo sin conexión, roles y publicación en tiendas es un proyecto de varias semanas. En la primera reunión cerramos alcance y calendario."
 },
 {
  "id": "big-data-analitica:resumen",
  "title": "Big data y analítica",
  "text": "Big data y analítica. Juntamos y limpiamos los datos que tienes dispersos para convertirlos en información que permita decidir, no solo reportar. La mayoría de empresas no tiene un problema de datos: tiene un problema de datos dispersos, duplicados y desactualizados. Reunimos lo que hay, lo limpiamos y lo convertimos en algo sobre lo que puedas decidir."
 },
 {
  "id": "big-data-analitica:problema",
  "title": "Big data y analítica: problema que resuelve",
  "text": "Big data y analítica. La información existe, pero nadie la puede consultar. Ventas en el e-commerce, inventario en el ERP, clientes en el CRM, gastos en la contabilidad y movimientos en archivos sueltos. Cada cifra tiene su propia versión, y para responder una pregunta sencilla hay que pedir tres archivos a tres personas y esperar dos días."
 },
 {
  "id": "big-data-analitica:entregables",
  "title": "Big data y analítica: qué construimos",
  "text": "Big data y analítica. Qué construimos: Integración de fuentes (Reunimos datos de sistemas, archivos y servicios externos en un modelo único, con reglas claras de prioridad ante diferencias.) Calidad y gobierno del dato (Detectamos duplicados, registros incompletos e inconsistencias, y definimos quién responde por cada dato. Sin dato limpio, cualquier análisis es una suposición.) Modelos de análisis (Agrupaciones, segmentaciones, tendencias y relaciones que responde preguntas concretas de tu negocio, no un mapa decorativo.) Procesamiento a escala (Pipelines capaces de trabajar con volúmenes altos de manera continua, no solo cargas puntuales que alguien ejecuta a mano.)"
 },
 {
  "id": "big-data-analitica:proceso",
  "title": "Big data y analítica: cómo trabajamos",
  "text": "Big data y analítica. Cómo lo hacemos: 1. Inventario de fuentes de datos: Listamos qué datos existen, quién los tiene, con qué frecuencia cambian y cuánto se confía en ellos. 2. Modelo unificado: Definimos cómo se relacionan las entidades de tu negocio y cuál sistema manda cuando hay discrepancia. 3. Pipeline y calidad: Construimos el proceso que carga, transforma y valida los datos, con monitoreo y alertas ante fallos. 4. Modelos y acceso: Creamos los análisis que necesitas y los dejamos disponibles en herramientas que tu equipo ya sabe usar."
 },
 {
  "id": "big-data-analitica:tecnologia",
  "title": "Big data y analítica: tecnología",
  "text": "Big data y analítica. Tecnologías: Python, PostgreSQL, Apache Spark, dbt, Airflow."
 },
 {
  "id": "big-data-analitica:resultados",
  "title": "Big data y analítica: resultados",
  "text": "Big data y analítica. Lo que cambia en tu operación: Preguntas que antes tomaban dos días se responden en segundos.; Una cifra única para cada indicador, con la que todos están de acuerdo.; Decisiones apoyadas en el comportamiento real de tu negocio.."
 },
 {
  "id": "big-data-analitica:faq1",
  "title": "Big data y analítica: ¿Qué tan grandes deben ser los datos para que valga la pena?",
  "text": "Pregunta: ¿Qué tan grandes deben ser los datos para que valga la pena? Respuesta: El tamaño no es lo importante. Lo que importa es la información dispersa y la decisión que quieres tomar mejor. En muchos casos, ordenar bien unos pocos millones de registros ya cambia por completo las decisiones del negocio."
 },
 {
  "id": "big-data-analitica:faq2",
  "title": "Big data y analítica: ¿Necesito contratar a un equipo de datos?",
  "text": "Pregunta: ¿Necesito contratar a un equipo de datos? Respuesta: No necesariamente. Dejamos los procesos documentados y la información accessible para tu equipo. Si más adelante el volumen o la experiencia lo justifican, puedes conformar ese equipo sin cambiar la infraestructura."
 },
 {
  "id": "big-data-analitica:faq3",
  "title": "Big data y analítica: ¿Qué pasa con los datos personales de mis clientes?",
  "text": "Pregunta: ¿Qué pasa con los datos personales de mis clientes? Respuesta: Se tratan con la que establece la normativa colombiana de protección de datos. Definimos junto con tu equipo qué se recoge, quién accede y cómo se elimina, y el diseño lo contempla desde el inicio."
 },
 {
  "id": "power-bi:resumen",
  "title": "Power BI",
  "text": "Power BI. Tableros ejecutivos que muestran lo que mueve tu negocio, con la información actualizada y el detalle disponible cuando alguien pregunta. Un tablero lleno de gráficos no sirve de nada si nadie entiende qué quiere decir. Diseñamos la vista correcta para cada audiencia, desde laGerencia que necesita un número hasta el equipo que necesita el detalle."
 },
 {
  "id": "power-bi:problema",
  "title": "Power BI: problema que resuelve",
  "text": "Power BI. Los reportes existen, pero nadie los mira. Se arman a mano, llegan tarde, cada persona los interpreta distinto y cuando alguien pregunta por qué bajó una cifra no hay forma de llegar al detalle. El reporte existe, pero no responde preguntas: las esconde."
 },
 {
  "id": "power-bi:entregables",
  "title": "Power BI: qué construimos",
  "text": "Power BI. Qué construimos: Indicadores definidos (Acordamos contigo qué significa cada métrica y cómo se calcula, para que el número sea el mismo en todos los reportes.) Tableros por audiencia (Una vista ejecutiva con lo esencial y vistas de análisis con el detalle, según quién necesita qué.) Actualización automática (Los tableros se refrescan solos desde tus sistemas, sin que alguien exporte y pegue archivos cada semana.) Alertas e indicadores de atención (Avisos cuando un indicador se sale del rango esperado, para actuar antes de que el problema sea visible en el mes.)"
 },
 {
  "id": "power-bi:proceso",
  "title": "Power BI: cómo trabajamos",
  "text": "Power BI. Cómo lo hacemos: 1. Definir las preguntas: Empezamos por lo que laGerencia quiere saber, no por los datos que hay disponibles. Al revés es como se construyen tableros que nadie usa. 2. Modelo de datos: Preparamos los datos para que los indicadores se calculen bien y las preguntas se respondan con rapidez. 3. Diseño de tableros: Construimos la vista y la revisamos con quienes la van a usar, ajustando hasta que la lectura sea inmediata. 4. Publicación y capacitacion: Publicamos el tablero, capacitamos a los usuarios y dejamos documentado cómo se mantiene."
 },
 {
  "id": "power-bi:tecnologia",
  "title": "Power BI: tecnología",
  "text": "Power BI. Tecnologías: Power BI, Power Query, DAX, SQL Server, PostgreSQL."
 },
 {
  "id": "power-bi:resultados",
  "title": "Power BI: resultados",
  "text": "Power BI. Lo que cambia en tu operación: Indicadores confiables y siempre actualizados, sin trabajo manual de Consolidation.; La posibilidad de llegar del número al detalle que lo explica, en un clic.; Reuniones de seguimiento con datos y no con versiones distintas del mismo número.."
 },
 {
  "id": "power-bi:faq1",
  "title": "Power BI: ¿Puedo ver los tableros en el celular?",
  "text": "Pregunta: ¿Puedo ver los tableros en el celular? Respuesta: Sí. Publicamos el tablero en la nube de Power BI y queda accesible desde el celular, la tablet o el navegador, sin instalar nada. También se puede incrustar en un portal interno si lo necesitas."
 },
 {
  "id": "power-bi:faq2",
  "title": "Power BI: ¿Quién mantiene los tableros después?",
  "text": "Pregunta: ¿Quién mantiene los tableros después? Respuesta: Depende de tu equipo. Dejamos todo documentado y capacitamos a la persona que lo va a administrar. Los tableros que dependen de datos que cambian seguido sí requieren mantenimiento, y eso lo hablamos antes de empezar."
 },
 {
  "id": "power-bi:faq3",
  "title": "Power BI: ¿Sirve si mis datos están en varios sistemas?",
  "text": "Pregunta: ¿Sirve si mis datos están en varios sistemas? Respuesta: Sí, y es el caso más común. El tablero puede combinar datos de distintos orígenes siempre que haya una forma de relacionarlos. En la revisión inicial confirmamos qué fuentes tienes y si se pueden cruzar."
 },
 {
  "id": "inteligencia-artificial-agentes:resumen",
  "title": "IA y agentes",
  "text": "IA y agentes. IA que consulta tus datos reales y actúa dentro de tu operación: responde consultas, detecta anomalías y ejecuta tareas, con la información de tu empresa. La mayoría de la IA empresarial que se vende no sabe nada de tu negocio. La nuestra se conecta a tus sistemas, responde con información verificada de tu operación y puede ejecutar acciones dentro de ella."
 },
 {
  "id": "inteligencia-artificial-agentes:problema",
  "title": "IA y agentes: problema que resuelve",
  "text": "IA y agentes. La IA genérica da respuestas que nadie puede usar. Un asistente que no conoce tu inventario, tu cartera ni tus procesos responde con generalidades. Para ser útil tiene que poder consultar el sistema donde vive la información, y para servir tiene que poder actuar sobre él."
 },
 {
  "id": "inteligencia-artificial-agentes:entregables",
  "title": "IA y agentes: qué construimos",
  "text": "IA y agentes. Qué construimos: Consultas en lenguaje natural (Pregunta sobre stock, cartera o ventas con tus palabras y obtén la respuesta con la información real del sistema.) Agentes de proceso (Asistentes que ejecutan tareas dentro de tu operación: generan órdenes, envían notificaciones, concilian documentos y detectan anomalías.) Análisis documental (Lectura y clasificación de facturas, contratos y documentos, extrayendo la información relevante y dejándola disponible para buscar y reportar.) Despliegue privado (Los modelos se ejecutan en tu infraestructura o en un entorno privado, para que la información de tu empresa no salga de tu control.)"
 },
 {
  "id": "inteligencia-artificial-agentes:proceso",
  "title": "IA y agentes: cómo trabajamos",
  "text": "IA y agentes. Cómo lo hacemos: 1. Identificar el caso de uso: Elegimos un caso concreto y medible. La IA que sirve es la que resuelve un problema definido, no la que demuestra capacidades. 2. Conectar las fuentes: Le damos acceso seguro a los sistemas donde vive la información que necesita, con permisos respetados. 3. Construir y validar: Desarrollamos el agente y lo probamos con casos reales, verificando que las respuestas sean correctas antes de dejarlo operando. 4. Despliegue y mejora: Lo ponemos en producción con registro de todo lo que hace, y lo ajustamos con el uso real."
 },
 {
  "id": "inteligencia-artificial-agentes:tecnologia",
  "title": "IA y agentes: tecnología",
  "text": "IA y agentes. Tecnologías: Python, LLMs privados, Vector databases, n8n, APIs REST."
 },
 {
  "id": "inteligencia-artificial-agentes:resultados",
  "title": "IA y agentes: resultados",
  "text": "IA y agentes. Lo que cambia en tu operación: Consultas sobre tu operación respondidas en segundos, sin pedir un reporte.; Tareas operativas ejecutadas automáticamente y con registro de qué se hizo.; Información de tu empresa procesada sin salir de tu infraestructura.."
 },
 {
  "id": "inteligencia-artificial-agentes:faq1",
  "title": "IA y agentes: ¿Necesito contratar ChatGPT u OpenAI?",
  "text": "Pregunta: ¿Necesito contratar ChatGPT u OpenAI? Respuesta: No necesariamente. Hay modelos que se ejecutan en tu propia infraestructura, y los usamos cuando la información de tu empresa no puede salir de tu control. La elección depende de la sensibilidad de los datos y del volumen de consultas."
 },
 {
  "id": "inteligencia-artificial-agentes:faq2",
  "title": "IA y agentes: ¿Qué tan confiable es?",
  "text": "Pregunta: ¿Qué tan confiable es? Respuesta: Un modelo de lenguaje puede equivocarse, y lo decimos con claridad. Por eso el diseño importa más que el modelo: el agente consulta fuentes verificables, muestra de dónde salió cada respuesta y, en las acciones que modifican datos, exige confirmación."
 },
 {
  "id": "inteligencia-artificial-agentes:faq3",
  "title": "IA y agentes: ¿Por dónde se empieza?",
  "text": "Pregunta: ¿Por dónde se empieza? Respuesta: Por un caso de uso concreto y acotado, con un resultado que se pueda medir. Así se demuestra el valor, se construye confianza y se evita una inversión grande con un resultado difuso."
 },
 {
  "id": "desarrollo-a-medida:resumen",
  "title": "Desarrollo a la medida",
  "text": "Desarrollo a la medida. Software construido específicamente para tu proceso, cuando ni las plantillas ni las plataformas existentes resuelven lo que necesitas. A veces el problema no se resuelve con una plataforma mejor, sino con un software que nunca se ha hecho. Construimos ese sistema: el que sigue tu proceso real, no el que le conviene al proveedor."
 },
 {
  "id": "desarrollo-a-medida:problema",
  "title": "Desarrollo a la medida: problema que resuelve",
  "text": "Desarrollo a la medida. Ningún sistema existente encaja con tu forma de trabajar. Cada opción te obliga a cambiar el proceso, sacrificar una excepción que importa o cargar con parches cada vez que la operación cambia. Terminas trabajando alrededor del software en lugar de con él."
 },
 {
  "id": "desarrollo-a-medida:entregables",
  "title": "Desarrollo a la medida: qué construimos",
  "text": "Desarrollo a la medida. Qué construimos: Aplicaciones web empresariales (Sistemas con la lógica de tu operación, ya sea un portal de clientes, una plataforma interna o un sistema de gestión completo.) Prototipos funcionales (Antes de construir el sistema completo, una versión usable para validar la idea con quienes la van a usar.) Integración con lo que ya tienes (Conectamos el nuevo sistema con tus herramientas actuales en lugar de exigir que las reemplaces.) Mantenimiento y evolución (Acompañamiento para que el sistema siga funcionando y siga creciendo con tu negocio.)"
 },
 {
  "id": "desarrollo-a-medida:proceso",
  "title": "Desarrollo a la medida: cómo trabajamos",
  "text": "Desarrollo a la medida. Cómo lo hacemos: 1. Entender el problema: Antes de proponer una solución, entendemos qué falla hoy y qué resultado concreto quieres. Sin eso, cualquier technologically válida sigue siendo equivocada. 2. Diseño y prototipo: Definimos la solución y construimos un prototipo funcional que puedes probar, para decidir con hechos y no con suposiciones. 3. Desarrollo iterativo: Construimos por bloques con entregas revisables. Ves el avance funcionando en cada etapa, no solo al final. 4. Puesta en marcha y soporte: Desplegamos, capacitamos y accompany al equipo hasta que opera el sistema con autonomía."
 },
 {
  "id": "desarrollo-a-medida:tecnologia",
  "title": "Desarrollo a la medida: tecnología",
  "text": "Desarrollo a la medida. Tecnologías: React, TypeScript, Node.js, NestJS, PostgreSQL, Docker."
 },
 {
  "id": "desarrollo-a-medida:resultados",
  "title": "Desarrollo a la medida: resultados",
  "text": "Desarrollo a la medida. Lo que cambia en tu operación: Un sistema que sigue tu proceso, sin obligarte a cambiarlo.; Entregas visibles y revisables en lugar de una sola entrega al final.; Software que es tuyo, sin dependencias que te limiten a futuro.."
 },
 {
  "id": "desarrollo-a-medida:faq1",
  "title": "Desarrollo a la medida: ¿Cuánto cuesta desarrollar un sistema a la medida?",
  "text": "Pregunta: ¿Cuánto cuesta desarrollar un sistema a la medida? Respuesta: Depende del alcance, y por eso la primera conversación es de alcance, no de precio. Definimos qué debe hacer el sistema, en qué plazo y con qué prioridad, y te damos una estimación cerrada antes de empezar. Sin ese claridad, cualquier cifra es una adivinanza."
 },
 {
  "id": "desarrollo-a-medida:faq2",
  "title": "Desarrollo a la medida: ¿Y si no sé bien lo que necesito?",
  "text": "Pregunta: ¿Y si no sé bien lo que necesito? Respuesta: Es lo más común y no es un problema. La primera fase es entender tu proceso y tus problemas, y de ahí sale la definición. Muchos clientes llegan pidiendo un software y descubren que lo que necesitan es otra cosa, y eso lo descubrimos antes de construir."
 },
 {
  "id": "desarrollo-a-medida:faq3",
  "title": "Desarrollo a la medida: ¿El código es mío?",
  "text": "Pregunta: ¿El código es mío? Respuesta: Sí. El código, la base de datos y la infraestructura quedan a tu nombre. No dependes de nosotros para seguir creciendo, y si algún día quieres cambiar de equipo o de proveedor, puedes hacerlo."
 },
 {
  "id": "consultoria-transformacion-digital:resumen",
  "title": "Consultoría digital",
  "text": "Consultoría digital. Diagnóstico y hoja de ruta para saber por dónde empezar, qué tecnología conviene y cómo evitar que la transformación se quede en un plan. No todas las empresas necesitan un sistema nuevo. Algunas necesitan dejar de hacer mal algo que ya hacen, y eso solo se sabe después de mirar la operación completa. Empezamos por el diagnóstico."
 },
 {
  "id": "consultoria-transformacion-digital:problema",
  "title": "Consultoría digital: problema que resuelve",
  "text": "Consultoría digital. La transformación digital se queda en un plan que nadie ejecuta. Se contrata una consultoría, se recibe un informe de doscientas páginas y una lista de herramientas recomendadas. Al año, nada ha cambiado, porque el informe no priorizó lo importante y nadie estaba listo para el siguiente paso."
 },
 {
  "id": "consultoria-transformacion-digital:entregables",
  "title": "Consultoría digital: qué construimos",
  "text": "Consultoría digital. Qué entregamos: Diagnóstico de procesos (Revisamos cómo trabaja la empresa hoy, dónde se pierde tiempo y dónde la información se rompe, sin buscar una solución de antemano.) Hoja de ruta priorizada (Qué se resuelve primero, qué después y qué conviene ni hacer. El orden importa: resolver mal en la etapa equivocada cuesta más que esperar.) Selección de tecnología (Evaluamos opciones con criterios de negocio —costo, soporte, capacidad de crecer— y no por ser la más nueva del mercado.) Acompañamiento en la ejecución (No entregamos el informe y nos vamos. Acompañamos la implementación de los primeros pasos, que es donde casi todos los proyectos se detienen.)"
 },
 {
  "id": "consultoria-transformacion-digital:proceso",
  "title": "Consultoría digital: cómo trabajamos",
  "text": "Consultoría digital. Cómo trabajamos: 1. Entrevistas y observación: Hablamos con las áreas que hacen el trabajo y observamos cómo se hace. La información útil está donde opera la empresa, no en el organizograma. 2. Análisis y priorización: Ordenamos las oportunidades por impacto y esfuerzo, para que los primeros resultados se vean pronto y financen el resto. 3. Hoja de ruta y decisión: Te entregamos la ruta recomendada con su costo, sus tiempos y sus riesgos, para decidir con información completa. 4. Ejecución y seguimiento: Si decides avanzar, empezamos por los pasos priorizados y medimos el resultado antes de pasar al siguiente."
 },
 {
  "id": "consultoria-transformacion-digital:tecnologia",
  "title": "Consultoría digital: tecnología",
  "text": "Consultoría digital. Tecnologías: Análisis de procesos, Business intelligence, Arquitectura, n8n."
 },
 {
  "id": "consultoria-transformacion-digital:resultados",
  "title": "Consultoría digital: resultados",
  "text": "Consultoría digital. Lo que obtienes: Una ruta clara y priorizada, no una lista de ideas sin orden.; Criterio propio para evaluar cualquier propuesta que recibas de otros proveedores.; Los primeros resultados medibles, en lugar de un informe que nadie aplica.."
 },
 {
  "id": "consultoria-transformacion-digital:faq1",
  "title": "Consultoría digital: ¿La consultoría es un gasto o una inversión?",
  "text": "Pregunta: ¿La consultoría es un gasto o una inversión? Respuesta: Depende de lo que quede después. Si termina en un informe que nadie aplica, fue un gasto. Si define qué se resuelve primero y evita que inviertas en el sistema equivocado, es la inversión más barata del proyecto. En la primera reunión te decimos con franqueza si tiene sentido seguir."
 },
 {
  "id": "consultoria-transformacion-digital:faq2",
  "title": "Consultoría digital: ¿Trabajan con empresas pequeñas?",
  "text": "Pregunta: ¿Trabajan con empresas pequeñas? Respuesta: Sí, y el alcance se ajusta. Una pyme no necesita una hoja de ruta de transformación de una compañía multinacional. Definimos un alcance proporcional al tamaño y la etapa de la empresa, con un entregable concreto y útil."
 },
 {
  "id": "consultoria-transformacion-digital:faq3",
  "title": "Consultoría digital: ¿Qué pasa si ya consulté con alguien más?",
  "text": "Pregunta: ¿Qué pasa si ya consulté con alguien más? Respuesta: Perfecto, es una ventaja. Revisamos el diagnóstico anterior con una mirada crítica, te decimos qué partes se sostienen y cuáles probablemente están mal, y evitamos que pagues dos veces por lo mismo."
 }
];
