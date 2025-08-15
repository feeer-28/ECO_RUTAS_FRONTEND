import React, { useEffect, useState } from "react";

interface Ruta {
  id: number;
  points: [number, number][];
  distance: number;
  duration: number;
  transportMode: string;
}

const RutasGuardadas: React.FC = () => {
  const [routes, setRoutes] = useState<Ruta[]>([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("routes") || "[]");
    setRoutes(saved);
  }, []);

  const handleDelete = (id: number) => {
    const updated = routes.filter((r) => r.id !== id);
    setRoutes(updated);
    localStorage.setItem("routes", JSON.stringify(updated));
  };

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">Historial de rutas</h2>
      {routes.length === 0 ? (
        <p>No hay rutas guardadas.</p>
      ) : (
        <table className="table-auto w-full border">
          <thead>
            <tr className="bg-gray-200">
              <th className="p-2 border">#</th>
              <th className="p-2 border">Puntos</th>
              <th className="p-2 border">Distancia</th>
              <th className="p-2 border">Duración</th>
              <th className="p-2 border">Modo</th>
              <th className="p-2 border">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {routes.map((r, idx) => (
              <tr key={r.id}>
                <td className="border p-2">{idx + 1}</td>
                <td className="border p-2">{r.points.map((p) => p.join(", ")).join(" → ")}</td>
                <td className="border p-2">{(r.distance / 1000).toFixed(2)} km</td>
                <td className="border p-2">{(r.duration / 60).toFixed(1)} min</td>
                <td className="border p-2">{r.transportMode}</td>
                <td className="border p-2">
                  <button
                    className="bg-red-500 text-white px-3 py-1 rounded"
                    onClick={() => handleDelete(r.id)}
                  >
                    Eliminar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default RutasGuardadas;
