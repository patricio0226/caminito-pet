/**
 * AppModel.js
 * Capa de datos — maneja todo con localStorage
 * Actúa como "base de datos" del frontend
 */

const AppModel = (() => {

  // ─────────────────────────────────────────
  //  SEMILLA DE DATOS DE PRUEBA
  // ─────────────────────────────────────────
  const seed = () => {
    if (localStorage.getItem('cp_seeded')) return;

    const users = [
      {
        id: 'u1',
        nombre: 'María López',
        email: 'maria@gmail.com',
        password: '1234',
        rol: 'cliente',
        avatar: null
      },
      {
        id: 'u2',
        nombre: 'Carlos Quispe',
        email: 'carlos@gmail.com',
        password: '1234',
        rol: 'conductor',
        avatar: null,
        vehiculo: 'Furgón Blanco • B3K-291',
        calificacion: 4.9,
        estado: 'disponible'
      }
    ];

    const mascotas = [
      {
        id: 'm1',
        duenoId: 'u1',
        nombre: 'Rocky',
        especie: 'Perro',
        raza: 'Labrador',
        peso: 12,
        certificado: true,
        foto: null
      }
    ];

    const reservas = [
      {
        id: 'r1',
        clienteId: 'u1',
        conductorId: 'u2',
        mascotaId: 'm1',
        origen: 'Lima (Miraflores)',
        destino: 'Trujillo',
        fecha: '2026-03-27',
        salida: '9:00 am',
        llegada: '4:00 pm',
        estado: 'en_ruta',       // pendiente | aceptada | en_ruta | completada | rechazada
        precio: 120,
        progreso: 62,
        distancia: '512 km',
        temperatura: '22°C',
        ubicacionActual: 'Huarmey, Áncash'
      }
    ];

    localStorage.setItem('cp_users',    JSON.stringify(users));
    localStorage.setItem('cp_mascotas', JSON.stringify(mascotas));
    localStorage.setItem('cp_reservas', JSON.stringify(reservas));
    localStorage.setItem('cp_seeded',   'true');
  };

  // ─────────────────────────────────────────
  //  HELPERS GENÉRICOS
  // ─────────────────────────────────────────
  const get  = key        => JSON.parse(localStorage.getItem(key) || '[]');
  const set  = (key, val) => localStorage.setItem(key, JSON.stringify(val));
  const uid  = ()         => '_' + Math.random().toString(36).substr(2, 9);

  // ─────────────────────────────────────────
  //  SESIÓN
  // ─────────────────────────────────────────
  const session = {
    save:  user  => localStorage.setItem('cp_session', JSON.stringify(user)),
    get:   ()    => JSON.parse(localStorage.getItem('cp_session') || 'null'),
    clear: ()    => localStorage.removeItem('cp_session')
  };

  // ─────────────────────────────────────────
  //  USUARIOS
  // ─────────────────────────────────────────
  const usuarios = {
    todos:    ()           => get('cp_users'),
    porEmail: email        => get('cp_users').find(u => u.email === email),
    crear:    data         => {
      const users = get('cp_users');
      const nuevo = { id: uid(), ...data };
      users.push(nuevo);
      set('cp_users', users);
      return nuevo;
    },
    actualizar: (id, data) => {
      const users = get('cp_users').map(u => u.id === id ? { ...u, ...data } : u);
      set('cp_users', users);
    }
  };

  // ─────────────────────────────────────────
  //  MASCOTAS
  // ─────────────────────────────────────────
  const mascotas = {
    todas:       ()         => get('cp_mascotas'),
    porDueno:    duenoId    => get('cp_mascotas').filter(m => m.duenoId === duenoId),
    porId:       id         => get('cp_mascotas').find(m => m.id === id),
    crear:       data       => {
      const lista = get('cp_mascotas');
      const nueva = { id: uid(), ...data };
      lista.push(nueva);
      set('cp_mascotas', lista);
      return nueva;
    },
    actualizar:  (id, data) => {
      const lista = get('cp_mascotas').map(m => m.id === id ? { ...m, ...data } : m);
      set('cp_mascotas', lista);
    }
  };

  // ─────────────────────────────────────────
  //  RESERVAS
  // ─────────────────────────────────────────
  const reservas = {
    todas:          ()           => get('cp_reservas'),
    porCliente:     clienteId    => get('cp_reservas').filter(r => r.clienteId === clienteId),
    porConductor:   conductorId  => get('cp_reservas').filter(r => r.conductorId === conductorId),
    porId:          id           => get('cp_reservas').find(r => r.id === id),
    pendientes:     ()           => get('cp_reservas').filter(r => r.estado === 'pendiente'),
    crear:          data         => {
      const lista = get('cp_reservas');
      const nueva = { id: uid(), estado: 'pendiente', ...data };
      lista.push(nueva);
      set('cp_reservas', lista);
      return nueva;
    },
    actualizarEstado: (id, estado) => {
      const lista = get('cp_reservas').map(r => r.id === id ? { ...r, estado } : r);
      set('cp_reservas', lista);
    }
  };

  // ─────────────────────────────────────────
  //  INIT
  // ─────────────────────────────────────────
  seed();

  return { session, usuarios, mascotas, reservas };

})();
