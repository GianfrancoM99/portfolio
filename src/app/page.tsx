import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-900 text-gray-100">
      {/* Header */}
      <header className="flex justify-between items-center p-6 bg-gray-800 shadow">
        <h1 className="text-2xl font-bold text-blue-300">Gianfranco Merad</h1>
        <nav className="space-x-6">
          <a href="#about" className="hover:text-blue-300">Sobre mí</a>
          <a href="#projects" className="hover:text-blue-300">Proyectos</a>
          <a href="#contact" className="hover:text-blue-300">Contacto</a>
        </nav>
      </header>

      {/* Tarjetas principales en flex con espacio */}
      <div className="flex flex-col gap-12 items-center mt-12">

        {/* Foto de perfil */}
        <div className="w-92 h-92 rounded-full overflow-hidden border-4 border-blue-300 shadow-lg">
          <Image
            src="/foto_perfil.jpg"
            alt="Foto de perfil de Gianfranco Merad"
            width={500}
            height={1500}
            className="object-cover w-full h-full"
          />
        </div>

        {/* Sobre mí */}
        <section id="about" className="max-w-3xl w-full p-12 text-center bg-gray-800 rounded-xl shadow">
          <h2 className="text-3xl font-semibold mb-4">Sobre mí</h2>
          <p className="text-lg text-gray-300">
            Soy Técnico Superior en Programación, apasionado por el desarrollo
            web y en búsqueda de mi primera experiencia profesional como programador.
          </p>
        </section>

        {/* Proyectos */}
        <section id="projects" className="max-w-3xl w-full p-12 text-center bg-gray-800 rounded-xl shadow">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl font-semibold mb-8 text-center">Proyectos</h2>
            <div className="gap-6 grid md:grid-cols-1">
              <div className="p-4 border border-gray-700 rounded-xl shadow hover:shadow-lg transition text-center w-fit mx-auto bg-gray-900">
                <a href="https://pp-sooty-six.vercel.app/" target="_blank" rel="noopener noreferrer" className="text-xl font-bold mb-2 text-blue-200 hover:text-blue-400">Práctica Profesionalizante: Historia del Volkswagen Golf</a>
              </div>
            </div>
          </div>
        </section>

        {/* Contacto */}
        <section id="contact" className="max-w-3xl w-full p-12 text-center bg-gray-800 rounded-xl shadow">
          <h2 className="text-3xl font-semibold mb-4">Contacto</h2>
          <p className="text-lg mb-6 text-gray-300">
            Si querés charlar, podés contactarme por mail o LinkedIn 👇
          </p>
          <div className="flex flex-col md:flex-row justify-center gap-6">
          <a
            href="mailto:meradgianfranco@gmail.com"
            className="px-6 py-3 bg-blue-500 text-white font-semibold rounded-lg shadow hover:bg-blue-600 transition"
          >
            Escríbeme
          </a>
          <a
            href="http://linkedin.com/in/gianfranco-merad"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 bg-blue-500 text-white font-semibold rounded-lg shadow hover:bg-blue-600 transition"
          >
            Perfil de LinkedIn
          </a>
          </div>
        </section>
      </div>
    </main>
  )
}