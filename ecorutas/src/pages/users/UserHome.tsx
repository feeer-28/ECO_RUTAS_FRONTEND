import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaUserCircle, FaSignOutAlt, FaMapMarkedAlt, FaHistory, FaTrophy } from "react-icons/fa";
import RouteForm from "../../components/forms/RoutesForm";
import ListarRutas from "../../components/tables/RoutesTable";
import MapView from "../../components/map/MapView";
import { usePoints } from "../../hooks/useRoutes"; // <-- IMPORTANTE

interface HomeUserProps {
  routes: any[];
  addRoute: (route: any) => void;
}

export default function DashboardUsuario({ addRoute }: HomeUserProps) {
  const [activeSection, setActiveSection] = useState("planificar");
  const [points, setPoints] = useState<[number, number][]>([]);
  const navigate = useNavigate();
  const { points: userPoints, addPoints } = usePoints(); // <-- USO DEL HOOK

  const handlePointsChange = (newPoints: [number, number][]) => {
    setPoints(newPoints);
  };

  const handleLogout = async () => {
    const token = localStorage.getItem("auth_token") || sessionStorage.getItem("auth_token");
    if (token) {
      try {
        await fetch("http://localhost:3333/user/logout", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        });
      } catch (err) {
        console.error("Error al cerrar sesión en backend", err);
      }
    }
    localStorage.removeItem("auth_token");
    sessionStorage.removeItem("auth_token");
    navigate("/");
  };

  const renderContent = () => {
    switch (activeSection) {
      case "planificar":
        return (
          <div className="p-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
            <RouteForm onSubmit={addRoute} />
            <div className="bg-gray-200 rounded-lg shadow-inner min-h-[400px]">
              <MapView
                points={points}
                onPointsChange={handlePointsChange}
                onRouteDataChange={(route) => {
                  console.log("Datos de la ruta:", route);
                  if (route.transportMode === "cycling" || route.transportMode === "walking") {
                    addPoints(5); // <-- SUMA 5 PUNTOS
                  }
                }}
              />
            </div>
          </div>
        );
      case "historial":
        return <ListarRutas />;
      case "logros":
        return (
          <div className="p-6">
            <h2 className="text-lg font-bold mb-4">Tus logros</h2>
            <p>Puntos actuales: <b>{userPoints}</b></p>
            {userPoints >= 20 && <p>🏅 ¡Felicidades! Has ganado una medalla</p>}
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="h-screen flex flex-col">
      {/* Navbar */}
      <div className="flex items-center justify-between bg-cyan-700 text-white px-6 py-3 shadow-lg">
        <h1 className="text-xl font-bold">Bienvenido...</h1>
        <div className="flex items-center space-x-4">
          <FaUserCircle size={28} />
          <button
            onClick={() => {
              const confirmed = window.confirm("¿Estás seguro de que deseas cerrar sesión?");
              if (confirmed) handleLogout();
            }}
            className="flex items-center space-x-2 bg-amber-100 hover:bg-amber-200 text-cyan-700 px-3 py-1 rounded"
          >
            <FaSignOutAlt />
            <span>Cerrar sesión</span>
          </button>
        </div>
      </div>

      {/* Contenedor principal */}
      <div className="flex flex-1">
        {/* Sidebar */}
        <div className="w-64 bg-gray-100 border-r p-4 space-y-2">
          <button
            onClick={() => setActiveSection("planificar")}
            className={`flex items-center space-x-2 w-full px-3 py-2 rounded ${
              activeSection === "planificar" ? "bg-cyan-700 text-white" : "hover:bg-cyan-700/50"
            }`}
          >
            <FaMapMarkedAlt />
            <span>Planificar rutas</span>
          </button>

          <button
            onClick={() => setActiveSection("historial")}
            className={`flex items-center space-x-2 w-full px-3 py-2 rounded ${
              activeSection === "historial" ? "bg-cyan-700 text-white" : "hover:bg-cyan-700/50"
            }`}
          >
            <FaHistory />
            <span>Historial de rutas</span>
          </button>

          <button
            onClick={() => setActiveSection("logros")}
            className={`flex items-center space-x-2 w-full px-3 py-2 rounded ${
              activeSection === "logros" ? "bg-cyan-700 text-white" : "hover:bg-cyan-700/50"
            }`}
          >
            <FaTrophy />
            <span>Logros</span>
          </button>
        </div>

        {/* Contenido dinámico */}
        <div className="flex-1 bg-white overflow-auto">{renderContent()}</div>
      </div>
    </div>
  );
}
