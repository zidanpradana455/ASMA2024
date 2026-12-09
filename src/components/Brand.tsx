import {Link} from 'react-router-dom';
import logo from '../assets/logo.png';

export const siteName = 'JoSCe';

export function Brand() {
  return <Link className="brand" to="/" aria-label="JoSCe, beranda">
    <img src={logo} alt="" width={42} height={42}/>
    <span>J<em>oSCe</em></span>
  </Link>;
}
