const movimientos = [
  { fecha: '2025-10-30', concepto: 'Compra #33336', importe: '-$4.250', estado: 'Pagado' },
  { fecha: '2025-10-12', concepto: 'Factura #1235', importe: '-$4.250', estado: 'Pendiente' },
  { fecha: '2025-09-01', concepto: 'Nota de crédito', importe: '+$1.000', estado: 'Acreditado' },
];
const tbody = document.querySelector('#movimientos tbody');
movimientos.forEach(m => {
  const row = `<tr><td>${m.fecha}</td><td>${m.concepto}</td><td>${m.importe}</td><td>${m.estado}</td></tr>`;
  tbody.insertAdjacentHTML('beforeend', row);
});
document.getElementById('pagar').addEventListener('click', () => alert('Flujo de pago demo'));
document.getElementById('logout').addEventListener('click', () => alert('Cerrar sesión'));
