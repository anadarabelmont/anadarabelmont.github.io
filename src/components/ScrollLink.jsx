import { useLocation, useNavigate } from 'react-router-dom';

// Link para uma seção da página inicial (ex: "projetos"). Se o usuário estiver
// numa página de projeto, volta para a inicial e rola até a seção.
export default function ScrollLink({ to, children, ...rest }) {
  const navigate = useNavigate();
  const location = useLocation();

  const scrollToSection = () => {
    document.getElementById(to)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleClick = (event) => {
    event.preventDefault();
    if (location.pathname !== '/') {
      navigate('/');
      window.setTimeout(scrollToSection, 150);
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
