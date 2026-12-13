import { http, graphql, HttpResponse, delay } from 'msw';
import { GRAPHQL_ENDPOINT, REST_ENTRENAMIENTOS_ENDPOINT } from '../graphql/endpoint';

const apiGraphql = graphql.link(GRAPHQL_ENDPOINT);

// Control de latencia simulada: ágil en consultas repetidas para buena UX y pruebas rápidas
const consultasExitosas = new Set();

function calcularRetraso(clave, msInicial = 250, msRepetida = 80) {
  if (consultasExitosas.has(clave)) {
    return msRepetida;
  }
  consultasExitosas.add(clave);
  return msInicial;
}

// ---------------------------------------------------------------------------
// Datos base de entrenamientos (compartidos entre REST y GraphQL)
// ---------------------------------------------------------------------------
const ENTRENAMIENTOS_INICIALES = [
  {
    id: 'cardio-hiit-express',
    titulo: 'Cardio HIIT Express',
    duracion: '30 min',
    duracionMinutos: 30,
    categoria: 'Cardio',
    nivel: 'Intermedio',
    caloriasEstimadas: 380,
    descripcion:
      'Sesión de intervalos de alta intensidad diseñada para mejorar la capacidad cardiovascular y acelerar el gasto calórico.',
  },
  {
    id: 'fuerza-tren-superior',
    titulo: 'Fuerza Tren Superior',
    duracion: '45 min',
    duracionMinutos: 45,
    categoria: 'Fuerza',
    nivel: 'Intermedio',
    caloriasEstimadas: 320,
    descripcion:
      'Rutina estructurada para fortalecer pecho, espalda, hombros y brazos con sobrecarga progresiva controlada.',
  },
  {
    id: 'potencia-piernas-gluteos',
    titulo: 'Potencia de Piernas y Glúteos',
    duracion: '50 min',
    duracionMinutos: 50,
    categoria: 'Fuerza',
    nivel: 'Avanzado',
    caloriasEstimadas: 440,
    descripcion:
      'Entrenamiento enfocado en tren inferior combinando ejercicios compuestos y trabajo unilateral de estabilidad.',
  },
  {
    id: 'yoga-movilidad-activa',
    titulo: 'Yoga y Movilidad Activa',
    duracion: '35 min',
    duracionMinutos: 35,
    categoria: 'Flexibilidad',
    nivel: 'Principiante',
    caloriasEstimadas: 180,
    descripcion:
      'Secuencia fluida orientada a liberar tensiones musculares, ampliar el rango articular y mejorar la postura.',
  },
  {
    id: 'circuito-funcional-core',
    titulo: 'Circuito Funcional y Core',
    duracion: '40 min',
    duracionMinutos: 40,
    categoria: 'Funcional',
    nivel: 'Intermedio',
    caloriasEstimadas: 360,
    descripcion:
      'Entrenamiento metabólico de cuerpo completo centrado en la estabilidad abdominal, coordinación y resistencia.',
  },
];

// ---------------------------------------------------------------------------
// Detalles extendidos para GraphQL (ejercicios específicos, repeticiones y calorías)
// ---------------------------------------------------------------------------
const DETALLES_INICIALES = {
  'cardio-hiit-express': {
    caloriasQuemadas: 380,
    ejercicios: [
      {
        id: 'ej-hiit-1',
        nombre: 'Burpees con salto vertical',
        series: 4,
        repeticiones: '15 repeticiones',
        descanso: '45 seg',
        calorias: 120,
        grupoMuscular: 'Cuerpo completo',
      },
      {
        id: 'ej-hiit-2',
        nombre: 'Escaladores dinámicos (Mountain Climbers)',
        series: 4,
        repeticiones: '40 segundos',
        descanso: '30 seg',
        calorias: 95,
        grupoMuscular: 'Core y Cardio',
      },
      {
        id: 'ej-hiit-3',
        nombre: 'Saltos de tijera (Jumping Jacks)',
        series: 4,
        repeticiones: '45 segundos',
        descanso: '30 seg',
        calorias: 85,
        grupoMuscular: 'Piernas y Cardio',
      },
      {
        id: 'ej-hiit-4',
        nombre: 'Skipping alto en el lugar',
        series: 3,
        repeticiones: '40 segundos',
        descanso: '30 seg',
        calorias: 80,
        grupoMuscular: 'Resistencia',
      },
    ],
  },
  'fuerza-tren-superior': {
    caloriasQuemadas: 320,
    ejercicios: [
      {
        id: 'ej-fts-1',
        nombre: 'Flexiones de brazos con pausa',
        series: 4,
        repeticiones: '12 repeticiones',
        descanso: '60 seg',
        calorias: 90,
        grupoMuscular: 'Pectorales y Tríceps',
      },
      {
        id: 'ej-fts-2',
        nombre: 'Remo unilateral con mancuerna',
        series: 4,
        repeticiones: '10 repeticiones por lado',
        descanso: '60 seg',
        calorias: 85,
        grupoMuscular: 'Espalda y Bíceps',
      },
      {
        id: 'ej-fts-3',
        nombre: 'Press militar de pie',
        series: 3,
        repeticiones: '10 repeticiones',
        descanso: '75 seg',
        calorias: 75,
        grupoMuscular: 'Hombros',
      },
      {
        id: 'ej-fts-4',
        nombre: 'Fondos de tríceps en banco',
        series: 3,
        repeticiones: '14 repeticiones',
        descanso: '45 seg',
        calorias: 70,
        grupoMuscular: 'Tríceps',
      },
    ],
  },
  'potencia-piernas-gluteos': {
    caloriasQuemadas: 440,
    ejercicios: [
      {
        id: 'ej-ppg-1',
        nombre: 'Sentadilla goblet controlada',
        series: 4,
        repeticiones: '12 repeticiones',
        descanso: '75 seg',
        calorias: 130,
        grupoMuscular: 'Cuádriceps y Glúteos',
      },
      {
        id: 'ej-ppg-2',
        nombre: 'Peso muerto rumano con mancuernas',
        series: 4,
        repeticiones: '10 repeticiones',
        descanso: '75 seg',
        calorias: 120,
        grupoMuscular: 'Isquiotibiales',
      },
      {
        id: 'ej-ppg-3',
        nombre: 'Zancadas búlgaras alternadas',
        series: 3,
        repeticiones: '10 repeticiones por pierna',
        descanso: '60 seg',
        calorias: 105,
        grupoMuscular: 'Glúteos y Equilibrio',
      },
      {
        id: 'ej-ppg-4',
        nombre: 'Puente de glúteo con elevación',
        series: 3,
        repeticiones: '15 repeticiones',
        descanso: '45 seg',
        calorias: 85,
        grupoMuscular: 'Glúteos y Core',
      },
    ],
  },
  'yoga-movilidad-activa': {
    caloriasQuemadas: 180,
    ejercicios: [
      {
        id: 'ej-yma-1',
        nombre: 'Saludo al sol fluido (Surya Namaskar)',
        series: 3,
        repeticiones: '5 ciclos lentos',
        descanso: '30 seg',
        calorias: 65,
        grupoMuscular: 'Movilidad global',
      },
      {
        id: 'ej-yma-2',
        nombre: 'Apertura de cadera en postura de paloma',
        series: 2,
        repeticiones: '60 segundos por lado',
        descanso: '20 seg',
        calorias: 45,
        grupoMuscular: 'Caderas y Lumbar',
      },
      {
        id: 'ej-yma-3',
        nombre: 'Rotación torácica en cuadrupedia',
        series: 3,
        repeticiones: '10 repeticiones por lado',
        descanso: '20 seg',
        calorias: 35,
        grupoMuscular: 'Espalda alta',
      },
      {
        id: 'ej-yma-4',
        nombre: 'Estiramiento profundo de cadena posterior',
        series: 2,
        repeticiones: '60 segundos',
        descanso: '20 seg',
        calorias: 35,
        grupoMuscular: 'Isquiotibiales y Espalda',
      },
    ],
  },
  'circuito-funcional-core': {
    caloriasQuemadas: 360,
    ejercicios: [
      {
        id: 'ej-cfc-1',
        nombre: 'Plancha frontal con toque de hombros',
        series: 4,
        repeticiones: '20 toques alternados',
        descanso: '45 seg',
        calorias: 95,
        grupoMuscular: 'Core profundo',
      },
      {
        id: 'ej-cfc-2',
        nombre: 'Swing con pesa rusa (Kettlebell Swing)',
        series: 4,
        repeticiones: '15 repeticiones',
        descanso: '45 seg',
        calorias: 110,
        grupoMuscular: 'Cadena posterior',
      },
      {
        id: 'ej-cfc-3',
        nombre: 'Thrusters con mancuernas',
        series: 3,
        repeticiones: '12 repeticiones',
        descanso: '60 seg',
        calorias: 90,
        grupoMuscular: 'Piernas y Hombros',
      },
      {
        id: 'ej-cfc-4',
        nombre: 'Bicho muerto controlado (Dead Bug)',
        series: 3,
        repeticiones: '14 repeticiones',
        descanso: '30 seg',
        calorias: 65,
        grupoMuscular: 'Abdomen y Estabilidad',
      },
    ],
  },
};

// Estado en memoria clonado para soportar altas vía POST y reinicio limpio entre pruebas
let entrenamientosStore = ENTRENAMIENTOS_INICIALES.map((item) => ({ ...item }));
let detallesStore = structuredClone(DETALLES_INICIALES);

export function resetearDatosMock() {
  entrenamientosStore = ENTRENAMIENTOS_INICIALES.map((item) => ({ ...item }));
  detallesStore = structuredClone(DETALLES_INICIALES);
  consultasExitosas.clear();
}

function construirEjerciciosPorDefecto(id, categoria, duracionMinutos) {
  const factorCalorias = categoria === 'Flexibilidad' ? 5 : 9;
  const caloriasTotales = Math.max(120, Math.round(duracionMinutos * factorCalorias));
  const caloriasPorBloque = Math.round(caloriasTotales / 3);

  return {
    caloriasQuemadas: caloriasTotales,
    ejercicios: [
      {
        id: `${id}-ej-1`,
        nombre: `Activación y calentamiento de ${categoria}`,
        series: 3,
        repeticiones: '10 repeticiones',
        descanso: '30 seg',
        calorias: caloriasPorBloque,
        grupoMuscular: 'Activación general',
      },
      {
        id: `${id}-ej-2`,
        nombre: `Bloque principal de ${categoria}`,
        series: 4,
        repeticiones: '12 repeticiones',
        descanso: '45 seg',
        calorias: caloriasTotales - caloriasPorBloque * 2,
        grupoMuscular: categoria,
      },
      {
        id: `${id}-ej-3`,
        nombre: 'Enfriamiento y recuperación controlada',
        series: 2,
        repeticiones: '45 segundos',
        descanso: '30 seg',
        calorias: caloriasPorBloque,
        grupoMuscular: 'Movilidad y Recuperación',
      },
    ],
  };
}

// ---------------------------------------------------------------------------
// Interceptores REST
// ---------------------------------------------------------------------------
const manejarGetEntrenamientos = async ({ request }) => {
  const url = new URL(request.url);
  const error =
    url.searchParams.get('error') ||
    (url.searchParams.get('simularError') === 'true' ? '500' : null);

  await delay(error ? 200 : calcularRetraso('rest-entrenamientos', 200, 60));

  if (error === '404') {
    return HttpResponse.json(
      {
        mensaje: 'No se encontró el catálogo de entrenamientos solicitado (404).',
      },
      { status: 404 }
    );
  }

  if (error === '500') {
    return HttpResponse.json(
      {
        mensaje:
          'El servidor experimentó un fallo interno al consultar los entrenamientos (500).',
      },
      { status: 500 }
    );
  }

  return HttpResponse.json(entrenamientosStore, { status: 200 });
};

const manejarPostEntrenamiento = async ({ request }) => {
  await delay(150);

  const cuerpo = await request.json().catch(() => null);
  const titulo = cuerpo?.titulo?.trim();
  const categoria = cuerpo?.categoria?.trim();
  const nivel = cuerpo?.nivel?.trim() || 'Intermedio';
  const descripcion =
    cuerpo?.descripcion?.trim() ||
    'Plan personalizado registrado por el usuario para seguimiento semanal.';
  const duracionMinutos = Number(cuerpo?.duracionMinutos);

  if (!titulo || !categoria || !Number.isFinite(duracionMinutos) || duracionMinutos < 5) {
    return HttpResponse.json(
      {
        mensaje:
          'Debes completar título, categoría y una duración válida de al menos 5 minutos.',
      },
      { status: 400 }
    );
  }

  const slugBase = titulo
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

  const idUnico = `${slugBase || 'plan'}-${entrenamientosStore.length + 1}`;
  const detalleGenerado = construirEjerciciosPorDefecto(
    idUnico,
    categoria,
    duracionMinutos
  );

  const nuevoEntrenamiento = {
    id: idUnico,
    titulo,
    duracion: `${duracionMinutos} min`,
    duracionMinutos,
    categoria,
    nivel,
    caloriasEstimadas: detalleGenerado.caloriasQuemadas,
    descripcion,
  };

  entrenamientosStore = [nuevoEntrenamiento, ...entrenamientosStore];
  detallesStore[idUnico] = detalleGenerado;

  return HttpResponse.json(nuevoEntrenamiento, { status: 201 });
};

// ---------------------------------------------------------------------------
// Exportación de handlers combinados REST + GraphQL
// ---------------------------------------------------------------------------
export const handlers = [
  http.get(REST_ENTRENAMIENTOS_ENDPOINT, manejarGetEntrenamientos),
  http.get('*/api/entrenamientos', manejarGetEntrenamientos),

  http.post(REST_ENTRENAMIENTOS_ENDPOINT, manejarPostEntrenamiento),
  http.post('*/api/entrenamientos', manejarPostEntrenamiento),

  apiGraphql.query('ObtenerDetalleEntrenamiento', async ({ variables }) => {
    const { id, simularError } = variables || {};

    await delay(
      simularError ? 200 : calcularRetraso(`gql-entrenamiento-${id}`, 200, 60)
    );

    if (simularError) {
      return HttpResponse.json({
        errors: [
          {
            message:
              'No fue posible obtener los ejercicios y calorías del entrenamiento seleccionado.',
            extensions: { code: 'ERROR_SIMULADO' },
          },
        ],
      });
    }

    const entrenamientoBase = entrenamientosStore.find(
      (item) => item.id.toLowerCase() === (id || '').toLowerCase()
    );
    const detalleExtra = entrenamientoBase
      ? detallesStore[entrenamientoBase.id]
      : null;

    const entrenamientoCompleto =
      entrenamientoBase && detalleExtra
        ? {
            ...entrenamientoBase,
            caloriasQuemadas: detalleExtra.caloriasQuemadas,
            ejercicios: detalleExtra.ejercicios,
          }
        : null;

    return HttpResponse.json({
      data: {
        entrenamiento: entrenamientoCompleto,
      },
    });
  }),
];
