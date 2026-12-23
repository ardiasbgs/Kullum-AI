import { Link } from 'react-router-dom';
import logo from '../assets/logo-transparent.png';

export function LogoMark(props) {
  return <img {...props} src={logo} alt="" />;
}

export default function Brand() {
  return (
    <Link className="brand" to="/" aria-label="Kullum AI beranda">
      <LogoMark width="38" height="38" />
      <span>Kullum <strong>AI</strong></span>
    </Link>
  );
}
