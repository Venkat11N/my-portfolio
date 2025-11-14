const Hero: React.FC = () => {
  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 to-gray-900">
      <div className="text-center px-6">
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 animate-fade-in">
          Hi, I'm <span className="text-blue-400">Venkatesh</span>
        </h1>

        <p className="text-xl md:text-2xl text-grey-300 mb-8">
          Full Stack Developer | Problem Solver
        </p>
      </div>
    </section>
  )
}