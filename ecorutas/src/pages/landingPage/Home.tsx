import React, { useState } from "react";
import { Header} from "../../components/header/header";

/*interface Route {
  name: string;
  description: string;
  slug: string;
}*/

interface TeamMember {
  name: string;
  image: string;
}

const LandingPage: React.FC = () => {
  const [showSearchResults, setShowSearchResults] = useState(false);

 /* const allRoutes: Route[] = [
    { name: "Ruta 1", description: "Conecta centro y norte", slug: "ruta-1" },
    { name: "Ruta 2", description: "Recorre el sur de la ciudad", slug: "ruta-2" },
  ];*/

  const teamMembers: TeamMember[] = [
    { name: "Juan Pérez", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQUcNdEFR29DXre9LTLKm6c4tVsc8hODLXlYg&s=150" },
    { name: "María López", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTefdAYZ6uy2rn4ODl9zSL1KwCAhiEPo9Xm-g&s=150" },
  ];

  /*const filteredRoutes = allRoutes.filter(route =>
    route.name.toLowerCase().includes(searchQuery.toLowerCase())
  );*/

  return (
    <div className="flex min-h-screen w-full flex-col bg-background">
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative w-full h-[70vh] flex items-center justify-center text-white">
          <img
            src="https://media.istockphoto.com/id/996843302/es/foto/catedral-bas%C3%ADlica-nuestra-se%C3%B1ora-de-la-asunci%C3%B3n-de-popay%C3%A1n-colombia.jpg?s=612x612&w=0&k=20&c=b0wFujuTWiafnwYhiTXxC8hEKdOlluOxIMP_9ura9Io="
            alt="Popayán"
            className="absolute inset-0 w-full h-full object-cover z-0"
          />
          
          <div className="absolute inset-0 bg-black/60 z-10" />
          <div className="container px-4 md:px-6 z-20 text-center">
            <div className="flex flex-col justify-center items-center space-y-6">
              {!showSearchResults ? (
                <>
                  <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl xl:text-6xl">
                    La forma más fácil de planificar tus {" "}
                    <span className="text-primary text-cyan-600">rutas</span>
                  </h1>
                  <p className="max-w-[600px] text-lg md:text-xl">
                    Con nuestra app, encuentra rutas eco-amigables en segundos.
                  </p>
                </>
              ) : (
                <h2 className="text-4xl font-bold tracking-tighter sm:text-5xl xl:text-6xl">
                  Resultados de la Búsqueda
                </h2>
              )}

              {/* Search Bar */}
              <div className="w-full max-w-2xl space-y-4">
                <div className="w-full max-w-md mx-auto">
                  <form
                    className="flex space-x-2"
                    onSubmit={(e) => {
                      e.preventDefault();
                      setShowSearchResults(true);
                    }}
                  >
                    
                  </form>
                </div>
                
              </div>
            </div>
          </div>
        </section>

        {/* Nosotros */}
        <section id="nosotros" className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6 text-center">
            <h2 className="text-3xl font-bold sm:text-5xl">Conoce al Equipo</h2>
            <div className="flex flex-wrap justify-center gap-8 pt-12">
              {teamMembers.map((member) => (
                <div key={member.name} className="text-center">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-24 h-24 rounded-full mx-auto border-4 border-primary/20"
                  />
                  <p className="mt-2 font-medium">{member.name}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t bg-card py-6 text-center text-sm text-gray-500">
        <p>&copy; {new Date().getFullYear()} Movilidad Sostenible</p>
      </footer>
    </div>
  );
};

export default LandingPage;
