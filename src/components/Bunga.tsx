import type {CSSProperties} from 'react';
import anggrek from '../assets/bunga/anggrek.webp';
import eukaliptus from '../assets/bunga/eukaliptus.webp';
import hortensia from '../assets/bunga/hortensia.webp';
import kosmos from '../assets/bunga/kosmos.webp';
import kuntumAster from '../assets/bunga/kuntum-aster.webp';
import kuntumHortensia from '../assets/bunga/kuntum-hortensia.webp';
import kuntumKosmos from '../assets/bunga/kuntum-kosmos.webp';
import kuntumKosmos2 from '../assets/bunga/kuntum-kosmos-2.webp';
import kuntumPoppy from '../assets/bunga/kuntum-poppy.webp';
import lavender from '../assets/bunga/lavender.webp';
import matahari from '../assets/bunga/matahari.webp';
import monstera from '../assets/bunga/monstera.webp';
import pakis from '../assets/bunga/pakis.webp';
import palem from '../assets/bunga/palem.webp';
import poppy from '../assets/bunga/poppy.webp';
import tulip from '../assets/bunga/tulip.webp';

const foto = {
  anggrek, eukaliptus, hortensia, kosmos, kuntumAster, kuntumHortensia, kuntumKosmos, kuntumKosmos2, kuntumPoppy,
  lavender, matahari, monstera, pakis, palem, poppy, tulip,
};
export type NamaBunga = keyof typeof foto;

/** Foto bunga yang tersembunyi, lalu melompat keluar saat induk `.mekar` disentuh kursor atau difokus. */
export function Bunga({nama, jeda = 0, depan, style}: {nama: NamaBunga; jeda?: number; depan?: boolean; style: CSSProperties}) {
  return <img className={depan ? 'bunga depan' : 'bunga'} src={foto[nama]} alt="" loading="lazy" draggable={false} style={{transitionDelay: `${jeda}ms`, ...style}}/>;
}
