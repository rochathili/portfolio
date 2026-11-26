function Header() {
  return (
    <header className="bg-amber-300/80 backdrop-blur-md sticky">
      <nav className="flex items-center h-14 mx-auto max-w-5xl px-6 justify-between top-0 z-10">
        <a href="#" className="font-bold">
          Thiago Rocha Lira
        </a>

        <ul className="flex justify-around gap-4">
          <li>
            <a
              href="#sobre"
              className="transition delay-50 ease-in-out duration-300 hover:bg-amber-700 hover:outline-2 text-sm px-1 py-1 rounded-2xl"
            >
              Sobre mim
            </a>
          </li>
          <li>
            <a
              href="#formacao"
              className="transition delay-50 ease-in-out duration-300 hover:bg-amber-700 hover:outline-2 text-sm px-1 py-1 rounded-2xl"
            >
              Formação
            </a>
          </li>
          <li>
            <a
              href="#contato"
              className="transition delay-50 ease-in-out duration-300 hover:bg-amber-700 hover:outline-2 text-sm px-1 py-1 rounded-2xl"
            >
              Contato
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}

export default Header;
