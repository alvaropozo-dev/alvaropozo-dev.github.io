import { encender, type Inicio, type Mandos } from './viaje';

export type Orden =
  | { tipo: 'inicio'; lienzo: OffscreenCanvas; datos: Inicio }
  | { tipo: 'tamano'; ancho: number; alto: number; densidad: number }
  | { tipo: 'puntero'; p: [number, number] | null }
  | { tipo: 'avance'; u: number }
  | { tipo: 'visible'; v: boolean }
  | { tipo: 'vertical'; v: boolean };

let mandos: Mandos | null = null;

addEventListener('message', ({ data }: MessageEvent<Orden>) => {
  switch (data.tipo) {
    case 'inicio':
      mandos = encender(data.lienzo, data.datos, (estado) => postMessage(estado));
      if (!mandos) postMessage('apagada');
      break;
    case 'tamano': mandos?.tamano(data.ancho, data.alto, data.densidad); break;
    case 'puntero': mandos?.puntero(data.p); break;
    case 'avance': mandos?.avance(data.u); break;
    case 'visible': mandos?.visible(data.v); break;
    case 'vertical': mandos?.vertical(data.v); break;
  }
});
