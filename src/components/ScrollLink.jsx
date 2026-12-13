import { useLocation, useNavigate } from 'react-router-dom';

// Link para uma seção da página inicial (ex: "projetos").
// Na página inicial, rola até a seção. Em outra página, volta para a inicial
// e a própria Home rola até a seção depois de montar (ver pages/Home.jsx).
export default function ScrollLink({ to, children, ...rest }) {
  const navigate = useNavigate();
  const location = useLocation();

  const scrollToSection = () => {
    document.getElementById(to)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleClick = (event) => {
    event.preventDefault();
    if (location.pathname !== '/') {
      navigate('/', { state: { scrollTo: to } });
    } else {
      scrollToSection();
    }
  };

  return (
    <a href={`#${to}`} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}
