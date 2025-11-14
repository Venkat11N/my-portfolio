export default function Navbar() {
  const navItems = ['Home', 'About', 'Projects', 'Contact'];

  return (
    <nav className="fixed top-0 w-full bg-gray-900/90 backdrop-blur-sm z-50">
      <div className="container mx-auto px-6 py-4">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold text-blue-400">Portfolio</h1>
          <ul className="flex space-x-6">
            {navItems.map((item) => (
              <li key={item}>
                <a
                  href={`#${item.toLowerCase()}`}
                  className="hover:text-blue-400 transition"
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>

      </div>
    </nav>
  )
}