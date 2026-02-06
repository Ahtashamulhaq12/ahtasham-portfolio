export default function Projects() {
  return (
    <section id="projects" className="bg-black text-white py-20 px-6 text-center">
      <h2 className="text-3xl font-bold mb-10">Projects</h2>

      <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
        <div className="border border-gray-700 p-6 rounded-lg">
          <h3 className="text-xl font-semibold">Bus Reservation System</h3>
          <p className="text-gray-400 mt-2">
            C++ based system with role management and seat booking features.
          </p>
        </div>

        <div className="border border-gray-700 p-6 rounded-lg">
          <h3 className="text-xl font-semibold">Cybersecurity Labs</h3>
          <p className="text-gray-400 mt-2">
            Hands-on practice with Linux, networking, and penetration testing tools.
          </p>
        </div>
      </div>
    </section>
  );
}