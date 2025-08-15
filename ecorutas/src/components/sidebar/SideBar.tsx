import React, { useState } from "react";

interface SidebarProps {
  setSelectedPage: (page: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ setSelectedPage }) => {
  const [openUsuarios, setOpenUsuarios] = useState(false);
  const [openRutas, setOpenRutas] = useState(false);

  return (
    <div className="w-64 bg-amber-50 shadow-md p-4 flex flex-col">
      <h2 className="text-lg text-cyan-700 font-bold mb-6">Panel Admin</h2>

      {/* Menú Usuarios */}
      <button
        onClick={() => setOpenUsuarios(!openUsuarios)}
        className="flex justify-between items-center w-full text-left py-2 px-3 hover:bg-cyan-700/50 rounded"
      >
        Usuarios
        <span>{openUsuarios ? "▲" : "▼"}</span>
      </button>
      {openUsuarios && (
        <div className="ml-4">
          <button
            onClick={() => setSelectedPage("crear-usuario")}
            className="block py-1 px-3 border-b-2 hover:bg-cyan-700/50 rounded w-full text-left"
          >
            Crear usuario
          </button>
          <button
            onClick={() => setSelectedPage("listar-usuarios")}
            className="border-b-2 block py-1 px-3 hover:bg-cyan-700/50 rounded w-full text-left"
          >
            Listar usuarios
          </button>
        </div>
      )}

      {/* Menú Rutas */}
      <button
        onClick={() => setOpenRutas(!openRutas)}
        className="flex justify-between items-center w-full text-left py-2 px-3 hover:bg-cyan-700/50 rounded mt-4"
      >
        Rutas
        <span>{openRutas ? "▲" : "▼"}</span>
      </button>
      {openRutas && (
        <div className="ml-4">
          <button
            onClick={() => setSelectedPage("crear-ruta")}
            className="border-b-2 block py-1 px-3 hover:bg-cyan-700/50 rounded w-full text-left"
          >
            Crear ruta
          </button>
          <button
            onClick={() => setSelectedPage("listar-rutas")}
            className="border-b-2 block py-1 px-3 hover:bg-cyan-700/50 rounded w-full text-left"
          >
            Listar rutas
          </button>
        </div>
      )}
    </div>
  );
};

export default Sidebar;
