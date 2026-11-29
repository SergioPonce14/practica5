export interface Caracteristica {
  id: string;
  icono: string;
  titulo: string;
  descripcion: string;
}
// Lista de características con sus respectivos detalles
export const caracteristicas: Caracteristica[] = [
  {
    id: 'convocatoria',
    icono: '⚽',
    titulo: 'Convocatoria en un toque',
    descripcion: 'Crea el partido, comparte el enlace y cierra los 14 jugadores con lista de espera.',
  },
  {
    id: 'equipos',
    icono: '⚖️',
    titulo: 'Equipos equilibrados',
    descripcion: 'Reparte petos en segundos teniendo en cuenta porteros y nivel de cada jugador.',
  },
  {
    id: 'pagos',
    icono: '💶',
    titulo: 'Pista dividida al céntimo',
    descripcion: 'Calcula cuánto pone cada uno y marca quién ha pagado sin líos en el grupo.',
  },
];