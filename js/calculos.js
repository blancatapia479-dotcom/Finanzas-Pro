function calcularUtilidad() {
  const ingresos = Number(document.getElementById('ingresos').value) || 0;
  const costos = Number(document.getElementById('costos').value) || 0;
  const gastos = Number(document.getElementById('gastos').value) || 0;
  const utilidad = ingresos - costos - gastos;
  document.getElementById('resultadoEstadoResultados').innerText =
    'Utilidad neta: $' + utilidad.toLocaleString('es-ES', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function validarBalance() {
  const activos = Number(document.getElementById('activos').value) || 0;
  const pasivos = Number(document.getElementById('pasivos').value) || 0;
  const capital = Number(document.getElementById('capital').value) || 0;
  const mensaje = activos === pasivos + capital ? 'Balance correcto ✔' : 'Error en el balance ❌';
  document.getElementById('resultadoBalance').innerText = mensaje;
}

function calcularFlujo() {
  const operaciones = Number(document.getElementById('operaciones').value) || 0;
  const inversiones = Number(document.getElementById('inversiones').value) || 0;
  const financiamiento = Number(document.getElementById('financiamiento').value) || 0;
  const salidas = Number(document.getElementById('salidas').value) || 0;
  const flujoNeto = operaciones + inversiones + financiamiento - salidas;
  document.getElementById('resultadoFlujo').innerText =
    'Flujo neto: $' + flujoNeto.toLocaleString('es-ES', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function calcularInteresSimple() {
  const capital = Number(document.getElementById('capitalSimple').value) || 0;
  const tasa = Number(document.getElementById('tasaSimple').value) || 0;
  const tiempo = Number(document.getElementById('tiempoSimple').value) || 0;
  const interes = capital * (tasa / 100) * tiempo;
  document.getElementById('resultadoInteresSimple').innerText =
    'Interés simple: $' + interes.toLocaleString('es-ES', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function calcularInteresCompuesto() {
  const capital = Number(document.getElementById('capitalCompuesto').value) || 0;
  const tasa = Number(document.getElementById('tasaCompuesto').value) || 0;
  const periodos = Number(document.getElementById('periodosCompuesto').value) || 1;
  const tiempo = Number(document.getElementById('tiempoCompuesto').value) || 0;
  const monto = capital * Math.pow(1 + (tasa / 100) / periodos, periodos * tiempo);
  document.getElementById('resultadoInteresCompuesto').innerText =
    'Monto compuesto: $' + monto.toLocaleString('es-ES', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function calcularROI() {
  const ganancia = Number(document.getElementById('gananciaROI').value) || 0;
  const inversion = Number(document.getElementById('inversionROI').value) || 0;
  const roi = inversion === 0 ? 0 : (ganancia / inversion) * 100;
  document.getElementById('resultadoROI').innerText =
    'ROI: ' + roi.toLocaleString('es-ES', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' %';
}

function calcularPuntoEquilibrio() {
  const costosFijos = Number(document.getElementById('costosFijos').value) || 0;
  const precioUnitario = Number(document.getElementById('precioUnitario').value) || 0;
  const costoVariable = Number(document.getElementById('costoVariableUnitario').value) || 0;
  const diferencia = precioUnitario - costoVariable;
  const unidades = diferencia === 0 ? 0 : costosFijos / diferencia;
  document.getElementById('resultadoEquilibrio').innerText =
    'Unidades para equilibrio: ' + unidades.toFixed(2);
}
