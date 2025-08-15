import React from "react";

const Topbar: React.FC = () => {
  const handleLogout = () => {
    localStorage.clear();
    window.location.href = "/login";
  };

  return (
    <div className="bg-white shadow-md px-6 py-3 flex justify-between items-center">
      <h1 className="text-lg text-cyan-700 font-bold">Dashboard</h1>
      <div className="flex items-center gap-4">
        <button
          onClick={handleLogout}
          className="bg-cyan-700 text-black px-3 py-1 rounded hover:bg-cyan-800"
        >
          Cerrar sesión
        </button>
        <img
          src="https://e7.pngegg.com/pngimages/722/101/png-clipart-computer-icons-user-profile-circle-abstract-miscellaneous-rim.png"
          alt="Perfil"
          className="w-10 h-10 rounded-full"
        />
      </div>
    </div>
  );
};

export default Topbar;
