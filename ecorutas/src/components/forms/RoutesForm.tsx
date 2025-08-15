import { useState } from "react";

interface RouteFormProps {
  onSubmit: (name: string) => void;
}

const RouteForm: React.FC<RouteFormProps> = ({ onSubmit }) => {
  const [name, setName] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    onSubmit(name);
    setName("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="p-2 flex gap-3 items-center"
    >
      <input
        type="text"
        placeholder="Nombre de la ruta"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="h-10 min-w-[200px] border rounded-lg px-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
      />
      <button
        type="submit"
        className="h-10 min-w-[100px] bg-blue-600 text-white text-sm font-medium rounded-lg px-4 transition hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-400"
      >
        Guardar
      </button>
    </form>
  );
};

export default RouteForm;
