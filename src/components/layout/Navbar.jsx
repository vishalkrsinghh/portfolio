const Navbar = () => {
  return (
    <header className="sticky top-0 z-50 backdrop-blur-xl">
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
        <h1 className="text-xl font-bold tracking-wide">
          Vishal<span className="text-blue-500">.</span>
        </h1>

        <ul className="hidden gap-8 md:flex">
          <li><a href="#about">About</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>
    </header>
  );
};

export default Navbar;