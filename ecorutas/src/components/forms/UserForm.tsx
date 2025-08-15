import React, { useState } from "react";

interface UserFormProps {
  onBack: () => void;
}

const UserForm: React.FC<UserFormProps> = ({ onBack }) => {
  const [formData, setFormData] = useState({
    nombre: "",
    apellido: "",
    email: "",       // cambiado
    password: "",    // cambiado
    rol: "usuario",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:3333/users", {  // cambiado
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!res.ok) {
        throw new Error("Error al crear el usuario");
      }

      alert("Usuario creado con éxito");
    } catch (error) {
      console.error(error);
      alert("Ocurrió un error");
    }
  };

  return (
    <div className="bg-white w-[600px] h-[550px] shadow-md rounded-lg p-6">
      <h2 className="text-xl font-semibold mb-4">Crear Usuario</h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block font-medium">Nombre</label>
          <input
            type="text"
            name="nombre"
            value={formData.nombre}
            onChange={handleChange}
            className="w-full border rounded px-3 py-2"
            required
          />
        </div>

        <div>
          <label className="block font-medium">Apellido</label>
          <input
            type="text"
            name="apellido"
            value={formData.apellido}
            onChange={handleChange}
            className="w-full border rounded px-3 py-2"
            required
          />
        </div>

        <div>
          <label className="block font-medium">Correo</label>
          <input
            type="email"
            name="email"   // cambiado
            value={formData.email}
            onChange={handleChange}
            className="w-full border rounded px-3 py-2"
            required
          />
        </div>

        <div>
          <label className="block font-medium">Contraseña</label>
          <input
            type="password"
            name="password"   // cambiado
            value={formData.password}
            onChange={handleChange}
            className="w-full border rounded px-3 py-2"
            required
          />
        </div>

        <div>
          <label className="block font-medium">Rol</label>
          <select
            name="rol"
            value={formData.rol}
            onChange={handleChange}
            className="w-full border rounded px-3 py-2"
          >
            <option value="admin">Admin</option>
            <option value="usuario">Usuario</option>
          </select>
        </div>

        <div className="flex justify-between">
          <button
            type="button"
            onClick={onBack}
            className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
          >
            Volver
          </button>
          <button
            type="submit"
            className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
          >
            Guardar
          </button>
        </div>
      </form>
    </div>
  );
};

export default UserForm;
