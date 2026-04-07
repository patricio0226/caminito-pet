/**
 * AuthController.js
 * Maneja autenticación: login, registro, sesión, logout
 */

const AuthController = (() => {

  // ─────────────────────────────────────────
  //  LOGIN
  // ─────────────────────────────────────────
  const login = (email, password) => {
    const user = AppModel.usuarios.porEmail(email.trim().toLowerCase());
    if (!user)             return { ok: false, msg: 'No existe una cuenta con ese correo 😕' };
    if (user.password !== password) return { ok: false, msg: 'Contraseña incorrecta 🔑' };

    AppModel.session.save(user);
    return { ok: true, user };
  };

  // ─────────────────────────────────────────
  //  REGISTRO
  // ─────────────────────────────────────────
  const registro = (nombre, email, password, rol = 'cliente') => {
    if (!nombre || !email || !password) return { ok: false, msg: 'Completa todos los campos 📝' };
    if (AppModel.usuarios.porEmail(email)) return { ok: false, msg: 'Ese correo ya está registrado 📧' };

    const user = AppModel.usuarios.crear({ nombre, email: email.toLowerCase(), password, rol, avatar: null });
    AppModel.session.save(user);
    return { ok: true, user };
  };

  // ─────────────────────────────────────────
  //  LOGIN SOCIAL (simulado)
  // ─────────────────────────────────────────
  const loginSocial = (proveedor) => {
    const nombres = ['Alex', 'Sam', 'Jordan', 'Casey', 'Morgan'];
    const nombre  = nombres[Math.floor(Math.random() * nombres.length)];
    const email   = `${nombre.toLowerCase()}+${proveedor}@${proveedor}.com`;

    let user = AppModel.usuarios.porEmail(email);
    if (!user) {
      user = AppModel.usuarios.crear({
        nombre: `${nombre} (${proveedor})`,
        email,
        password: uid(),
        rol: 'cliente',
        avatar: null
      });
    }
    AppModel.session.save(user);
    return { ok: true, user };
  };

  // ─────────────────────────────────────────
  //  SESIÓN
  // ─────────────────────────────────────────
  const sesionActual = () => AppModel.session.get();

  const logout = () => {
    AppModel.session.clear();
    window.location.href = '/index.html';
  };

  const protegerRuta = (rolRequerido) => {
    const user = sesionActual();
    if (!user) {
      window.location.href = '/index.html';
      return null;
    }
    if (rolRequerido && user.rol !== rolRequerido) {
      // Redirigir al dashboard correcto
      if (user.rol === 'conductor') window.location.href = '/views/conductor/dashboard.html';
      else                          window.location.href = '/views/home.html';
      return null;
    }
    return user;
  };

  // Helper interno
  const uid = () => '_' + Math.random().toString(36).substr(2, 9);

  return { login, registro, loginSocial, sesionActual, logout, protegerRuta };

})();
