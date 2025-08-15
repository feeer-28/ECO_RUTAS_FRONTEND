import React, { useState } from "react";
import Sidebar from "../../components/sidebar/SideBar";
import Topbar from "../../components/header/Topbar";
import CrearUsuario from "../../components/forms/UserForm";
import ListarUsuarios from "../../components/tables/UserTable";
import CrearRuta from "../../components/forms/RoutesForm";
import ListarRutas from "../../components/tables/RoutesTable";
import MapView from "../../components/map/MapView";

const Dashboard: React.FC = () => {
  const [selectedPage, setSelectedPage] = useState<string>("");
  const [points, setPoints] = useState<[number, number][]>(() => {
    const saved = localStorage.getItem("waypoints");
    return saved ? JSON.parse(saved) : [];
  });
  const [routeData, setRouteData] = useState<{ distance: number; duration: number; transportMode: string }>({
    distance: 0,
    duration: 0,
    transportMode: "driving",
  });

  const renderContent = () => {
    switch (selectedPage) {
      case "crear-usuario":
        return <CrearUsuario />;
      case "listar-usuarios":
        return <ListarUsuarios />;
      case "crear-ruta":
        return <CrearRuta />;
      case "listar-rutas":
        return <ListarRutas />;
      case "mapa":
        return (
          <MapView
            points={points}
            onPointsChange={setPoints}
            onRouteDataChange={setRouteData}
          />
        );
      default:
        return <h1 className="text-2xl font-bold">Bienvenido al Dashboard</h1>;
    }
  };

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <Sidebar setSelectedPage={setSelectedPage} />

      {/* Contenido principal */}
      <div className="flex-1 flex flex-col">
        {/* Barra superior */}
        <Topbar />

        {/* Área de contenido */}
        <main className="flex-1 p-6">{renderContent()}</main>
      </div>
    </div>
  );
};

export default Dashboard;
