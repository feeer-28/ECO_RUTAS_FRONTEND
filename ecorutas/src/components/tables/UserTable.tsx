import React, { useEffect, useState } from "react";

interface Usuario {
  id: number;
  nombre: string;
  apellido: string;
  email: string;
  rol: "usuario" | "admin";
}

const TablaUsuarios: React.FC = () => {
  const [usuarios, setUsuarios] = useState<Usuario[]>([]);
  const [editUser, setEditUser] = useState<Usuario | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Cargar usuarios al montar el componente
  useEffect(() => {
    const fetchUsuarios = async () => {
      try {
        const res = await fetch("http://localhost:3333/users");
        if (!res.ok) throw new Error("Error al cargar usuarios");
        const data = await res.json();
        setUsuarios(data);
      } catch (error) {
        console.error(error);
        alert("No se pudieron cargar los usuarios");
      }
    };
    fetchUsuarios();
  }, []);

  // Abrir modal con datos del usuario seleccionado
  const handleEdit = (usuario: Usuario) => {
    setEditUser(usuario);
    setIsModalOpen(true);
  };

  // Guardar cambios del modal
  const handleSave = async () => {
    if (!editUser) return;
    try {
      const res = await fetch(`http://localhost:3333/users/${editUser.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editUser),
      });
      if (!res.ok) throw new Error("Error al actualizar usuario");

      const data = await res.json();
      setUsuarios((prev) =>
        prev.map((u) => (u.id === editUser.id ? data.usuario : u))
      );
      setIsModalOpen(false);
      setEditUser(null);
    } catch (error) {
      console.error(error);
      alert("No se pudo actualizar el usuario");
    }
  };

  // Eliminar usuario
  const handleDelete = async (id: number) => {
    if (!confirm("¿Seguro que deseas eliminar este usuario?")) return;
    try {
      const res = await fetch(`http://localhost:3333/users/${id}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error("Error al eliminar usuario");

      setUsuarios((prev) => prev.filter((u) => u.id !== id));
    } catch (error) {
      console.error(error);
      alert("No se pudo eliminar el usuario");
    }
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold text-cyan-700 mb-4">Lista de Usuarios</h2>
      <div className="overflow-x-auto">
        <table className="min-w-full border border-gray-200 rounded-lg">
          <thead>
            <tr className="bg-cyan-700/50 text-white">
              <th className="px-6 py-3 text-left text-sm font-medium">ID</th>
              <th className="px-6 py-3 text-left text-sm font-medium">Nombre</th>
              <th className="px-6 py-3 text-left text-sm font-medium">Email</th>
              <th className="px-6 py-3 text-left text-sm font-medium">Rol</th>
              <th className="px-6 py-3 text-center text-sm font-medium">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {usuarios.map((usuario) => (
              <tr key={usuario.id} className="border-b hover:bg-gray-50">
                <td className="px-6 py-3">{usuario.id}</td>
                <td className="px-6 py-3">{usuario.nombre} {usuario.apellido}</td>
                <td className="px-6 py-3">{usuario.email}</td>
                <td className="px-6 py-3">{usuario.rol}</td>
                <td className="px-6 py-3 text-center">
                  <button
                    onClick={() => handleEdit(usuario)}
                    className="bg-cyan-600 text-white px-3 py-1 rounded-lg mr-2 hover:bg-cyan-700 transition"
                  >
                    Editar
                  </button>
                  <button
                    onClick={() => handleDelete(usuario.id)}
                    className="bg-red-500 text-white px-3 py-1 rounded-lg hover:bg-red-700 transition"
                  >
                    Desactivar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modal de edición */}
      {isModalOpen && editUser && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center">
          <div className="bg-white p-6 rounded-lg shadow-lg w-[400px]">
            <h3 className="text-xl font-semibold mb-4">Editar Usuario</h3>
            <input
              type="text"
              value={editUser.nombre}
              onChange={(e) => setEditUser({ ...editUser, nombre: e.target.value })}
              className="w-full border rounded px-3 py-2 mb-3"
              placeholder="Nombre"
            />
            <input
              type="text"
              value={editUser.apellido}
              onChange={(e) => setEditUser({ ...editUser, apellido: e.target.value })}
              className="w-full border rounded px-3 py-2 mb-3"
              placeholder="Apellido"
            />
            <input
              type="email"
              value={editUser.email}
              onChange={(e) => setEditUser({ ...editUser, email: e.target.value })}
              className="w-full border rounded px-3 py-2 mb-3"
              placeholder="Email"
            />
            <select
              value={editUser.rol}
              onChange={(e) =>
                setEditUser({ ...editUser, rol: e.target.value as "usuario" | "admin" })
              }
              className="w-full border rounded px-3 py-2 mb-4"
            >
              <option value="usuario">Usuario</option>
              <option value="admin">Admin</option>
            </select>

            <div className="flex justify-end">
              <button
                onClick={() => setIsModalOpen(false)}
                className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400 mr-2"
              >
                Cancelar
              </button>
              <button
                onClick={handleSave}
                className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
              >
                Guardar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TablaUsuarios;
