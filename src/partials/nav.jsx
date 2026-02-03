
function Nav() {
  return (
    <nav className="bg-bg h-16 flex justify-between items-center px-70 fixed top-0 left-0 right-0 w-full z-50">
        <img src="img\logo.png" className="h-12" alt="logo" />
        <ul className="flex font-xs text-[#4b5563] gap-4">
            <li >
                <a href="" className="pb-1 relative after:content-[''] after:absolute after:w-0 after:h-[2px] after:bottom-0 after:left-0 after:bg-[#0e74bc] after:transition-all after:duration-300 hover:after:w-full hover:text-[#0e74bc] transition-colors duration-300">Accueil</a>
            </li>
            <li>
                <a href="" className="pb-1 relative after:content-[''] after:absolute after:w-0 after:h-[2px] after:bottom-0 after:left-0 after:bg-[#0e74bc] after:transition-all after:duration-300 hover:after:w-full hover:text-[#0e74bc] transition-colors duration-300">Services</a>
            </li>
            <li>
                <a href="" className="pb-1 relative after:content-[''] after:absolute after:w-0 after:h-[2px] after:bottom-0 after:left-0 after:bg-[#0e74bc] after:transition-all after:duration-300 hover:after:w-full hover:text-[#0e74bc] transition-colors duration-300">À propos</a>
            </li>
            <li>
                <a href="" className="pb-1 relative after:content-[''] after:absolute after:w-0 after:h-[2px] after:bottom-0 after:left-0 after:bg-[#0e74bc] after:transition-all after:duration-300 hover:after:w-full hover:text-[#0e74bc] transition-colors duration-300">Contact</a>
            </li>
            
        </ul>
    </nav>
  );
}

export default Nav;