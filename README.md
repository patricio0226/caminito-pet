# 🐾 Caminito Pet — Guía de Instalación

## Estructura del Proyecto

```
caminito-pet/
│
├── index.html                        ← LOGIN (punto de entrada)
│
├── models/
│   └── AppModel.js                   ← Base de datos (localStorage)
│
├── controllers/
│   ├── AuthController.js             ← Autenticación y sesiones
│   ├── ReservaController.js          ← Lógica de reservas
│   └── ConductorController.js        ← Panel conductor
│
└── views/
    ├── home.html                     ← Dashboard CLIENTE
    └── conductor/
        └── dashboard.html            ← Dashboard CONDUCTOR
```

---

## ⚙️ Cómo abrirlo

### Opción 1 — VS Code + Live Server (recomendado)
1. Instala la extensión **Live Server** en VS Code
2. Abre la carpeta `caminito-pet/` en VS Code
3. Clic derecho sobre `index.html` → **"Open with Live Server"**
4. Se abrirá en `http://127.0.0.1:5500/index.html`

### Opción 2 — Python (sin instalar nada extra)
```bash
cd caminito-pet
python -m http.server 8080
# Abrir: http://localhost:8080
```

### Opción 3 — Node.js
```bash
npx serve caminito-pet
```

---

## 🔑 Credenciales de prueba

| Rol | Email | Contraseña |
|-----|-------|------------|
| 👤 Cliente | maria@gmail.com | 1234 |
| 🚐 Conductor | carlos@gmail.com | 1234 |

---

## 🧭 Flujo del sistema

### Como Cliente:
1. Login → redirige a `views/home.html`
2. Busca destino → crea reserva → paga con QR Yape
3. Registra mascotas con foto
4. Ve historial de reservas

### Como Conductor:
1. Login → redirige a `views/conductor/dashboard.html`
2. Ve solicitudes pendientes → acepta/rechaza
3. Inicia viaje → marca como completado
4. Cambia estado: disponible / ocupado

---

## 🗄️ Datos en localStorage

| Clave | Descripción |
|-------|-------------|
| `cp_users` | Usuarios registrados |
| `cp_mascotas` | Mascotas por dueño |
| `cp_reservas` | Todas las reservas |
| `cp_session` | Sesión activa |
| `cp_seeded` | Control de datos semilla |

Para **resetear** la BD: abre DevTools → Application → Local Storage → elimina todo con prefijo `cp_`

---

## 🎨 Tecnologías

- HTML5 + CSS3 vanilla (sin frameworks)
- JavaScript vanilla (ES6+)
- Google Fonts: Nunito + Paytone One
- localStorage como base de datos
- Canvas API para QR Yape simulado
- FileReader API para subida de imágenes

---

## ✅ Funcionalidades implementadas

- [x] Login con roles (cliente / conductor)
- [x] Registro de nuevas cuentas
- [x] Login social simulado (Google / Facebook)
- [x] Protección de rutas por rol
- [x] Dashboard cliente con buscador
- [x] Rutas populares con cards visuales
- [x] Viaje activo con barra de progreso
- [x] Registro de mascotas con foto
- [x] Creación de reservas
- [x] Pago QR Yape (simulado con Canvas)
- [x] Subida de voucher de pago
- [x] Dashboard conductor con sidebar
- [x] Aceptar / rechazar reservas
- [x] Iniciar y completar viajes
- [x] Toggle disponible / ocupado
- [x] Estadísticas del conductor
- [x] Diseño responsive mobile + desktop
- [x] Animaciones y micro-interacciones
- [x] Toasts de notificación
