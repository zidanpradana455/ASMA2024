import {Link} from 'react-router-dom';
import logo from '../assets/logo.png';

export const siteName = 'JSosCe';

export function Brand() {
  return <Link className="brand" to="/" aria-label="JSosCe, beranda">
    <img src={logo} alt="" width={42} height={42}/>
    <span>JSos<em>Ce</em></span>
  </Link>;
}
