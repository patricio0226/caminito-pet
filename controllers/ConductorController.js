/**
 * ConductorController.js
 * Lógica del panel del conductor
 */

const ConductorController = (() => {

  const getAsignaciones = (conductorId) => {
    // Reservas asignadas a este conductor
    const propias = AppModel.reservas.todos
      ? AppModel.reservas.todas().filter(r => r.conductorId === conductorId)
      : [];

    // Reservas pendientes sin conductor (pool abierto)
    const pendientes = AppModel.reservas.pendientes();

    return { propias, pendientes };
  };

  const aceptarReserva = (reservaId, conductorId) => {
    const lista = JSON.parse(localStorage.getItem('cp_reservas') || '[]');
    const idx   = lista.findIndex(r => r.id === reservaId);
    if (idx === -1) return { ok: false };

    lista[idx].conductorId = conductorId;
    lista[idx].estado      = 'aceptada';
    lista[idx].salida      = '9:00 am';
    lista[idx].llegada     = '5:00 pm';
    localStorage.setItem('cp_reservas', JSON.stringify(lista));
    return { ok: true };
  };

  const rechazarReserva = (reservaId) => {
    AppModel.reservas.actualizarEstado(reservaId, 'rechazada');
    return { ok: true };
  };

  const iniciarViaje = (reservaId) => {
    AppModel.reservas.actualizarEstado(reservaId, 'en_ruta');
    return { ok: true };
  };

  const completarViaje = (reservaId) => {
    AppModel.reservas.actualizarEstado(reservaId, 'completada');
    return { ok: true };
  };

  const toggleEstado = (conductorId, estadoActual) => {
    const nuevoEstado = estadoActual === 'disponible' ? 'ocupado' : 'disponible';
    AppModel.usuarios.actualizar(conductorId, { estado: nuevoEstado });
    return nuevoEstado;
  };

  return { getAsignaciones, aceptarReserva, rechazarReserva, iniciarViaje, completarViaje, toggleEstado };

})();
