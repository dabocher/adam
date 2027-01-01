# Adam Gestión — Plan de tareas

Web app (PWA) para la protectora canina ADAM (El Masnou). Sirve para gestionar turnos de voluntarios, perros, incidencias, multimedia y campañas solidarias.

## Instrucciones para el agente (LEER ANTES DE CADA TAREA)

1. Trabaja **una sola tarea cada vez**, en el orden del documento. No adelantes tareas futuras.
2. Antes de usar una API de Convex, Convex Auth, Next.js o Tailwind, **consulta la documentación oficial o el código ya instalado en `node_modules`**. No inventes funciones ni opciones. Si no estás seguro, dilo en lugar de adivinar.
3. Al terminar cada tarea ejecuta `npx tsc --noEmit` y `npm run lint`. Si fallan, corrígelo antes de continuar.
4. Cuando termines una tarea, márcala con `[x]` en este archivo y haz un commit con mensaje en inglés (`feat: ...`, `fix: ...`, `chore: ...`).
5. Si una tarea es demasiado grande, divídela en subtareas y anótalas en este archivo.
6. No añadas librerías que no estén en este documento sin justificarlo en un comentario del commit.
7. Escribe el código y los identificadores en **inglés**. Todos los textos visibles para el usuario van en **español (es-ES)**.

## Stack

- **Frontend:** Next.js (App Router) + TypeScript (strict) + Tailwind CSS
- **Backend y BD:** Convex (queries, mutations, actions, crons, file storage)
- **Autenticación:** Convex Auth (`@convex-dev/auth`) con magic link por email (Resend) y acceso solo por invitación
- **Notificaciones:** Web Push (`web-push`) desde una action de Convex con `"use node"`
- **Validación:** validadores de Convex en el backend, `zod` en formularios
- **Fechas:** `date-fns` y `date-fns-tz`, zona horaria fija `Europe/Madrid`
- **PWA:** manifest + service worker propio (sin librerías pesadas)
- **Idioma de la interfaz:** español

## Contexto del dominio

- 46 voluntarios, de los cuales unos 5 son administradores.
- Hay **dos franjas** al día, todos los días de la semana:
  - `morning`: 09:00–11:00
  - `evening`: 18:00–20:00
- El turno es **genérico**. Tareas del turno: pasear a los perros o hacer campo en zona controlada (sin contacto con otros perros), limpiar jaulas, cambiar recipientes de agua, dar la comida al final del turno y suministrar la medicación mezclada con la comida si el perro la tiene.
- Hay voluntarios **fijos** (asignados a una plantilla) y **eventuales** (se apuntan según disponibilidad).
- Problema a resolver: hoy una administradora rehace y republica el calendario en WhatsApp entre 3 y 4 veces al día. La app debe ser la **única fuente de verdad** del calendario, siempre actualizada en tiempo real.
- El chat sigue siendo WhatsApp. La app solo incluye un **tablón de novedades** y notificaciones push.

## Convenciones de código

- Estructura de carpetas:
  - `app/` rutas (App Router), con grupos `(auth)`, `(volunteer)` y `(admin)`
  - `components/` componentes reutilizables (`components/ui/` para los básicos)
  - `convex/` funciones y esquema del backend
  - `lib/` utilidades (fechas, formato, constantes)
- Server Components por defecto. `"use client"` solo cuando haga falta (hooks de Convex, interactividad).
- Los datos se leen con `useQuery` de Convex para tener tiempo real. No uses `fetch` para datos de Convex en el cliente.
- Cada mutation comprueba la **autenticación y el rol** al principio, con helpers `requireUser(ctx)` y `requireAdmin(ctx)` en `convex/lib/auth.ts`.
- Las fechas de turno se guardan como `date: string` (`"YYYY-MM-DD"`, hora de Madrid) y `slot: "morning" | "evening"`. Evita guardar horas en UTC para los turnos.
- Diseño **mobile-first** (la mayoría usará el móvil). Botones grandes, buen contraste, accesible.
- Mensajes de error claros en español para el usuario.

---

# FASE 0 — Base del proyecto

## Paleta de colores

- **Fondo principal:** `#f3f4f6` (blanco roto con toque azul muy sutil)
- **Fondo claro / tarjetas:** `#ffffff` (blanco puro para contraste sobre el fondo)
- **Texto principal:** `#1f2937` (gris muy oscuro, no negro puro)
- **Texto secundario:** `#4b5563` (gris medio para descripciones, labels)
- **Bordes / separadores:** `#e5e7eb` (gris claro)
- **Color primario:** `#2563eb` (azul)
- **Color primario hover:** `#1d4ed8` (azul más oscuro)
- **Éxito:** `#16a34a` (verde)
- **Advertencia:** `#d97706` (ámbar)
- **Peligro / error:** `#dc2626` (rojo)
- **Negro (solo cuando sea estrictamente necesario):** `#333333` (gris fuerte, nunca negro puro)

> Regla: nunca usar `#000000` ni `#ffffff` como color de texto o fondo de pantalla (excepto tarjetas/modales sobre fondo oscuro). El fondo general es siempre `#f3f4f6`.

- [x] **0.1** Crear el proyecto con `create-next-app` (TypeScript, Tailwind, App Router, ESLint, alias `@/*`, sin `src/`).
- [x] **0.2** Instalar y configurar Convex (`npx convex dev`), crear `convex/` y conectar `ConvexClientProvider` en `app/layout.tsx`.
- [x] **0.3** Configurar `.env.local` y crear `.env.example` con todas las variables necesarias (sin valores reales).
- [x] **0.4** Añadir `lib/constants.ts` con:
  - `SLOTS = { morning: { label: "Mañana", start: "09:00", end: "11:00" }, evening: { label: "Tarde", start: "18:00", end: "20:00" } }`
  - `TIMEZONE = "Europe/Madrid"`
  - Nombres de los días de la semana en español.
- [x] **0.5** Crear los componentes UI básicos en `components/ui/`: `Button`, `Card`, `Input`, `Badge`, `Dialog`, `Spinner`, `EmptyState`, `Toast`. Con Tailwind, sin librerías externas.
- [x] **0.6** Crear el layout de la app con navegación inferior en móvil y barra lateral en escritorio. Secciones: Turnos, Perros, Incidencias, Fotos, Novedades, Campañas y (solo admin) Administración.
- [x] **0.7** Configurar Prettier y un script `npm run check` que ejecute tsc, lint y format.
- [x] **0.8** Configurar sistema de testing: Vitest + React Testing Library + Playwright. 76 tests pasando (componentes UI, layout, constantes, E2E).

# FASE 1 — Autenticación, roles y turnos (MVP)

## 1A. Autenticación e invitaciones

- [ ] **1.1** Instalar y configurar Convex Auth con proveedor de email (magic link) usando Resend. Dejar el proveedor de email aislado en `convex/auth.ts`.
- [ ] **1.2** Esquema `users`: `name`, `email`, `phone?`, `role: "admin" | "volunteer"`, `active: boolean`, `avatarStorageId?`, `consentAcceptedAt?`.
- [ ] **1.3** Esquema `invitations`: `email`, `role`, `invitedBy`, `status: "pending" | "accepted" | "revoked"`, `createdAt`.
- [ ] **1.4** **Acceso solo por invitación:** si el email no tiene una invitación `pending` ni un usuario `active`, el inicio de sesión se rechaza. Al entrar por primera vez se crea el usuario con el rol de la invitación y esta pasa a `accepted`.
- [ ] **1.5** Crear helpers `requireUser` y `requireAdmin` en `convex/lib/auth.ts`.
- [ ] **1.6** Página `/login` (pedir email, mensaje "Te hemos enviado un enlace") y middleware de Next.js que redirija a `/login` si no hay sesión.
- [ ] **1.7** Pantalla de primer acceso: pedir nombre, teléfono (opcional) y **aceptar la política de privacidad** (RGPD). Guardar `consentAcceptedAt`.
- [ ] **1.8** Pantalla admin `/admin/users`: listar usuarios, invitar por email (individual), cambiar rol, desactivar/reactivar.
- [ ] **1.9** Seed de desarrollo (`convex/seed.ts`) que cree 1 admin y 8 voluntarios de prueba.

## 1B. Modelo de turnos

- [ ] **1.10** Esquema `shiftTemplates`: `weekday` (0 = lunes … 6 = domingo), `slot`, `minVolunteers`, `maxVolunteers`, `active`, `fixedVolunteerIds: Id<"users">[]`.
- [ ] **1.11** Esquema `shifts`: `date`, `slot`, `minVolunteers`, `maxVolunteers`, `templateId?`, `notes?`, `cancelled: boolean`. Índice por `date`.
- [ ] **1.12** Esquema `signups`: `shiftId`, `userId`, `type: "fixed" | "extra"`, `status: "confirmed" | "cancelled"`, `createdAt`, `cancelledAt?`, `cancelReason?`. Índices por `shiftId` y por `userId`.
- [ ] **1.13** Admin: pantalla `/admin/templates` para crear y editar la plantilla semanal (rejilla de 7 días × 2 franjas) con mínimo, máximo y voluntarios fijos de cada hueco.
- [ ] **1.14** Función interna `generateShiftsForRange(startDate, endDate)`: crea los `shifts` a partir de las plantillas activas y añade a los fijos como `signups` de tipo `fixed`. Debe ser **idempotente** (no duplicar si se ejecuta dos veces).
- [ ] **1.15** Cron diario en `convex/crons.ts` que garantice que existen turnos para las próximas 4 semanas.
- [ ] **1.16** Botón admin "Generar semanas" para forzar la generación manualmente.

## 1C. Calendario y apuntarse

- [ ] **1.17** Query `shifts.listByWeek(weekStart)`: devuelve los turnos de la semana con sus inscritos (nombre y avatar) y contadores, en tiempo real.
- [ ] **1.18** Página `/turnos`: vista semanal. En móvil, lista por días con dos tarjetas (mañana y tarde). En escritorio, rejilla de 7 columnas. Navegación entre semanas.
- [ ] **1.19** Componente `ShiftCard` con estado visual:
  - Verde: completo.
  - Amarillo: ha llegado al mínimo pero quedan plazas.
  - Rojo: por debajo del mínimo.
  - Gris: pasado o cancelado.
  - Muestra "X/Y" y los nombres de los inscritos.
- [ ] **1.20** Mutation `signups.join(shiftId)`: comprueba autenticación, que el turno no haya pasado, que no esté cancelado, que no esté lleno y que el usuario no esté ya inscrito. Debe ser **segura ante concurrencia** (la comprobación de aforo y la inserción en la misma mutation). Si ya hubo una inscripción cancelada, reactivarla.
- [ ] **1.21** Mutation `signups.leave(shiftId, reason?)`: marca la inscripción como cancelada. Si el usuario es fijo, registra la baja solo de esa semana (no toca la plantilla).
- [ ] **1.22** Botones "Me apunto" y "Me borro" en `ShiftCard` con actualización optimista y gestión de errores.
- [ ] **1.23** Aviso "no puedo ir" para un turno próximo (menos de 24 h): pide motivo y marca el turno como "necesita relevo".
- [ ] **1.24** Página `/mis-turnos`: próximos turnos del usuario y su historial.
- [ ] **1.25** Admin: poder añadir o quitar manualmente a un voluntario de un turno, editar el aforo de un turno concreto, añadir una nota y cancelar un turno (por ejemplo, festivo).
- [ ] **1.26** Vista admin "Resumen de la semana": huecos sin cubrir, huecos por debajo del mínimo, voluntarios con más y menos turnos.
- [ ] **1.27** Botón "Compartir semana": genera una imagen (PNG) o un texto formateado con el calendario de la semana, listo para pegar en WhatsApp. Se usará una vez por semana, no cada vez que alguien se apunta.
- [ ] **1.28** Tests de las mutations críticas (`join` con aforo lleno, doble inscripción, turno pasado, generación idempotente) con `convex-test` y Vitest.

## 1D. PWA y notificaciones push

- [ ] **1.29** `manifest.webmanifest`, iconos, `theme_color` y registro de service worker. La app debe poder instalarse en la pantalla de inicio.
- [ ] **1.30** Esquema `pushSubscriptions`: `userId`, `endpoint`, `keys`, `userAgent`, `createdAt`. Botón en perfil para activar y desactivar las notificaciones (con aviso de que en iPhone hay que instalar antes la PWA).
- [ ] **1.31** Action de Convex (`"use node"`) con `web-push` y claves VAPID en variables de entorno. Eliminar las suscripciones que devuelvan 404 o 410.
- [ ] **1.32** Esquema `notificationPreferences` por usuario: avisos de turno cubierto/descubierto, recordatorio, novedades.
- [ ] **1.33** Notificaciones que se envían:
  - Admins: cuando un voluntario se apunta, se borra o marca "no puedo ir".
  - Voluntarios (los que tengan activado el aviso): cuando un turno próximo (en menos de 48 h) queda por debajo del mínimo.
  - Voluntario inscrito: **recordatorio la víspera** a las 20:00 y **2 horas antes** del turno (cron).
- [ ] **1.34** Evitar notificaciones duplicadas o excesivas: agrupar avisos a admins si ocurren muchos en pocos minutos.
- [ ] **1.35** Fallback por email (Resend) para quien no tenga push activado, solo para el recordatorio de la víspera.

**Criterio de aceptación de la Fase 1:** una administradora configura la plantilla una vez; los voluntarios se apuntan y se borran desde el móvil; todos ven el calendario actualizado al instante sin que nadie lo republique; los admins reciben avisos; cada voluntario recibe un recordatorio.

---

# FASE 2 — Perros, necesidades e incidencias

## 2A. Perros y jaulas

- [ ] **2.1** Esquema `cages`: `name`, `zone`, `notes?`, `active`.
- [ ] **2.2** Esquema `dogs`: `name`, `photoStorageId?`, `birthDate?` o `approxAge?`, `sex`, `chipNumber?`, `breed?`, `size`, `status: "available" | "fostered" | "resident" | "adopted" | "deceased"`, `cageId?`, `temperament`, `sociability: { withDogs, withPeople }`, `walkNotes` (por ejemplo: "tira de la correa", "no puede con otros perros"), `fieldOnly: boolean` (solo campo, sin salir a pasear), `arrivalDate`, `notes`.
- [ ] **2.3** Esquema `dogFeeding`: `dogId`, `foodType`, `amountPerMeal`, `mealsPerDay`, `notes`.
- [ ] **2.4** Esquema `medications`: `dogId`, `drug`, `dose`, `frequency`, `startDate`, `endDate?`, `instructions`, `givenWithFood: boolean`, `active`.
- [ ] **2.5** Esquema `medicationLogs`: `medicationId`, `date`, `slot`, `givenBy`, `givenAt`, `notes?`. Un registro por medicación, fecha y franja.
- [ ] **2.6** Esquema `healthRecords`: `dogId`, `type` (vacuna, desparasitación, esterilización, analítica, otro), `date`, `nextDueDate?`, `notes`, `vetName?`.
- [ ] **2.7** Página `/perros`: listado en tarjetas con foto, nombre, jaula, estado y una insignia 💊 si tiene medicación activa. Buscador y filtros (estado, zona, con medicación).
- [ ] **2.8** Página `/perros/[id]`: ficha completa con pestañas Resumen, Cuidados, Salud, Incidencias y Fotos.
- [ ] **2.9** Formularios admin para crear y editar un perro (subida de foto de perfil a Convex storage) y para cambiar su jaula.
- [ ] **2.10** Página `/admin/cages`: gestionar jaulas y ver cuál ocupa cada perro (vista por zonas).
- [ ] **2.11** Gestión de medicación desde la ficha del perro (alta, edición, finalización).
- [ ] **2.12** Alertas admin: medicaciones que terminan en menos de 3 días y vacunas o revisiones con fecha próxima o vencida.

## 2B. Hoja de turno

- [ ] **2.13** Página `/turno-actual` ("Hoja de turno") para el voluntario: lista de perros por zona con jaula, si pasea o solo campo, comida, y medicación del día con un botón "Administrada" que registra quién y cuándo. Debe poder usarse con una mano y con guantes (botones grandes).
- [ ] **2.14** Checklist del turno (limpieza de jaulas, agua cambiada, comida dada, medicación completada) con estado **compartido entre los voluntarios del turno** en tiempo real.
- [ ] **2.15** Vista admin del día: qué medicaciones faltan por administrar y qué turnos tienen la checklist incompleta.

## 2C. Incidencias

- [ ] **2.16** Esquema `incidents`: `dogId?`, `cageId?`, `zone?`, `type` (heces/diarrea, vómito, cojera, herida, pelea, ladridos/ansiedad, material roto, fuga, otro), `severity: "low" | "medium" | "high"`, `description`, `reportedBy`, `status: "open" | "in_progress" | "resolved"`, `assignedTo?`, `resolution?`, `createdAt`, `resolvedAt?`, `mediaIds[]`.
- [ ] **2.17** Formulario rápido de incidencia (pocos toques): perro o zona, tipo, gravedad, nota y foto opcional. Accesible con un botón flotante desde cualquier pantalla.
- [ ] **2.18** Página `/incidencias` con filtros por estado, perro, tipo y gravedad. Los admins pueden asignar, cambiar el estado y añadir comentarios.
- [ ] **2.19** Esquema `incidentComments` y comentarios en cada incidencia.
- [ ] **2.20** Notificación push inmediata a los admins si la gravedad es alta.
- [ ] **2.21** Historial de incidencias dentro de la ficha del perro.

---

# FASE 3 — Fotos y vídeos

- [ ] **3.1** Esquema `media`: `storageId`, `kind: "photo" | "video"`, `thumbnailStorageId?`, `uploadedBy`, `dogIds[]`, `caption?`, `approvedForSocial: boolean`, `createdAt`, `sizeBytes`, `durationSec?`.
- [ ] **3.2** Subida desde el móvil usando URLs de subida de Convex (`generateUploadUrl`). Admitir selección múltiple y barra de progreso.
- [ ] **3.3** Compresión en el cliente antes de subir: redimensionar fotos (máx. 1920 px) y limitar el tamaño de vídeo (aviso si supera un máximo configurable, por ejemplo 100 MB).
- [ ] **3.4** Generar miniaturas de fotos y de vídeos (frame del vídeo) en el cliente y subirlas junto al original.
- [ ] **3.5** Etiquetar uno o varios perros por foto o vídeo.
- [ ] **3.6** Página `/fotos`: galería en cuadrícula con carga progresiva, filtros por perro, tipo, autor y fecha.
- [ ] **3.7** Galería dentro de la ficha de cada perro.
- [ ] **3.8** Visor a pantalla completa con reproducción de vídeo.
- [ ] **3.9** Admin: marcar como "apta para redes/adopción", filtrar por esa marca y **descargar selección** (ZIP en el cliente).
- [ ] **3.10** Permisos: un voluntario puede borrar solo sus propias subidas; el admin puede borrar cualquiera. Al borrar, eliminar también el fichero del storage.
- [ ] **3.11** Panel admin con el espacio de almacenamiento usado y los ficheros más pesados.

---

# FASE 4 — Novedades y campañas solidarias

## 4A. Tablón de novedades

- [ ] **4.1** Esquema `announcements`: `title`, `body`, `authorId`, `pinned`, `createdAt`, `mediaIds[]`.
- [ ] **4.2** Página `/novedades`: feed cronológico con las fijadas arriba. Solo los admins publican.
- [ ] **4.3** Marca de leído y contador de novedades sin leer en la navegación.
- [ ] **4.4** Opción al publicar de enviar notificación push a todos.
- [ ] **4.5** Botón "Copiar para WhatsApp" que formatea la novedad como texto.

## 4B. Campañas

- [ ] **4.6** Esquema `campaigns`: `name`, `type` (calendario, lotería, rifa, mercadillo, otro), `description`, `unitPrice`, `stock?`, `goalAmount?`, `startDate`, `endDate`, `responsibleId`, `status`, `imageStorageId?`.
- [ ] **4.7** Esquema `sales`: `campaignId`, `soldBy`, `quantity`, `amount`, `buyerName?`, `paymentMethod` (efectivo, Bizum, transferencia), `paid: boolean`, `notes?`, `createdAt`.
- [ ] **4.8** Página `/campanas`: listado de campañas activas con barra de progreso hacia el objetivo y stock restante.
- [ ] **4.9** Registrar una venta desde el móvil (voluntario) y descuento automático de stock.
- [ ] **4.10** Vista admin: resumen por campaña (total recaudado, pendiente de cobrar, ranking de vendedores) y exportación a CSV.
- [ ] **4.11** Marcar ventas como cobradas / liquidadas al entregar el dinero a un admin.

---

# FASE 5 — Calidad, privacidad y puesta en producción

- [ ] **5.1** Revisión RGPD: política de privacidad, texto de consentimiento, exportación y borrado de los datos de un voluntario a petición, y opción de ocultar el teléfono al resto de voluntarios (solo visible para admins).
- [ ] **5.2** Revisión de permisos: comprobar que **cada** query y mutation valida el rol, y que los voluntarios no pueden leer datos de administración.
- [ ] **5.3** Accesibilidad: foco visible, etiquetas en formularios, contraste suficiente, tamaño de letra legible.
- [ ] **5.4** Estados vacíos, de carga y de error en todas las pantallas. Manejo de modo sin conexión (aviso claro y que la app no se rompa).
- [ ] **5.5** Pruebas en iPhone (Safari y PWA instalada) y en Android (Chrome).
- [ ] **5.6** Despliegue: Convex en producción, frontend en Vercel, dominio propio o subdominio (por ejemplo `app.adamprotectora.org`), variables de entorno y dominio de Resend verificado.
- [ ] **5.7** Backup periódico de los datos (exportación de Convex) y documentación para restaurar.
- [ ] **5.8** `README.md` con instrucciones de instalación, variables de entorno, arquitectura y cómo invitar usuarios, para que otra persona pueda mantener el proyecto.
- [ ] **5.9** Piloto con 5–6 voluntarios y 2 administradores durante dos semanas. Recoger feedback y apuntar ajustes en una sección nueva de este archivo.

---

# Backlog (no hacer ahora)

- Chat propio dentro de la app (de momento se mantiene WhatsApp).
- Lista de espera automática cuando un turno está lleno.
- Estadísticas de horas de voluntariado por persona.
- Perfil público de perros en adopción con enlace compartible.
- Enlace público de las campañas para que la gente reserve.
- Integración con calendario (archivo `.ics` / Google Calendar).
