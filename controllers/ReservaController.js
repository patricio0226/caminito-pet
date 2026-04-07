/**
 * ReservaController.js
 * Lógica de reservas para el cliente
 */

const ReservaController = (() => {

  const crearReserva = (clienteId, mascotaId, origen, destino, fecha, precio) => {
    if (!mascotaId || !origen || !destino || !fecha)
      return { ok: false, msg: 'Completa todos los campos de la reserva 🐾' };

    const reserva = AppModel.reservas.crear({
      clienteId,
      conductorId: null,
      mascotaId,
      origen,
      destino,
      fecha,
      salida: null,
      llegada: null,
      estado: 'pendiente',
      precio,
      progreso: 0,
      distancia: calcularDistancia(origen, destino),
      temperatura: '—',
      ubicacionActual: origen
    });

    return { ok: true, reserva };
  };

  const reservasCliente = (clienteId) => {
    return AppModel.reservas.porCliente(clienteId).map(r => {
      const mascota   = AppModel.mascotas.porId(r.mascotaId);
      const conductor = r.conductorId ? AppModel.usuarios.porEmail(
        AppModel.usuarios.todos().find(u => u.id === r.conductorId)?.email
      ) : null;
      return { ...r, mascota, conductor };
    });
  };

  const viactivo = (clienteId) => {
    return AppModel.reservas.porCliente(clienteId)
      .find(r => r.estado === 'en_ruta' || r.estado === 'aceptada');
  };

  // Precios de referencia Lima → Destino
  const PRECIOS = {
    'Ica':      { min: 80,  max: 120 },
    'Arequipa': { min: 250, max: 400 },
    'Cusco':    { min: 300, max: 450 },
    'Trujillo': { min: 100, max: 150 },
    'Piura':    { min: 180, max: 250 },
    'Chiclayo': { min: 150, max: 200 }
  };

  const getPrecio = (destino) => {
    const d = Object.keys(PRECIOS).find(k => destino.includes(k));
    if (!d) return { min: 100, max: 200 };
    return PRECIOS[d];
  };

  const calcularDistancia = (origen, destino) => {
    const DIST = { Ica: '306 km', Arequipa: '1009 km', Cusco: '1105 km', Trujillo: '555 km', Piura: '981 km', Chiclayo: '766 km' };
    const d = Object.keys(DIST).find(k => destino.includes(k));
    return d ? DIST[d] : '—';
  };

  return { crearReserva, reservasCliente, viactivo, getPrecio, PRECIOS };

})();
