export function Logo() {
  return (
    <a className="logo" href="#top" aria-label="Trovexo home">
      <i />
      Trovexo
    </a>
  );
}

export default function Header() {
  return (
    <header className="nav">
      <div className="wrap">
        <Logo />
        <nav className="menu" aria-label="Main">
          <a href="#services">Services</a>
          <a href="#solutions">Solutions</a>
          <a href="#process">Process</a>
          <a href="#pricing">Pricing</a>
          <a href="#faq">FAQ</a>
        </nav>
        <a className="btn blue" href="#contact">Get started →</a>
      </div>
    </header>
  );
}
