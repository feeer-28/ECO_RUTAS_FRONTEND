import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; // <-- importar

type FormState = {
  nombre: string;
  apellido: string;
  email: string;
  password: string;
  confirmPassword: string;
};

export default function Register(): JSX.Element {
  const [form, setForm] = useState<FormState>({
    nombre: "",
    apellido: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const navigate = useNavigate(); // <-- inicializar hook

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm((s) => ({ ...s, [name]: value }));
  };

  const isValid =
    form.nombre.trim().length > 1 &&
    form.apellido.trim().length > 1 &&
    form.email.includes("@") &&
    form.password.length >= 4 &&
    form.password === form.confirmPassword;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValid) return;

    setLoading(true);
    setError(null);
    setSuccess(null);

    try {
      const res = await fetch("http://localhost:3333/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nombre: form.nombre,
          apellido: form.apellido,
          email: form.email,
          password: form.password,
        }),
      });

      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.error || "Error al registrar usuario");
      }

      setSuccess("Registro exitoso. Redirigiendo al login...");
      setForm({
        nombre: "",
        apellido: "",
        email: "",
        password: "",
        confirmPassword: "",
      });

      // redirigir al login después de 1.5 segundos
      setTimeout(() => navigate("/login"), 1500);
    } catch (err: any) {
      setError(err.message || "Error al registrar usuario");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-amber-100 flex items-center justify-center px-4">
      <div className="w-full max-w-sm bg-white rounded-2xl shadow-lg p-6">
        <h2 className="text-center text-2xl font-bold text-cyan-700 mb-6">
          Crear cuenta
        </h2>

        {error && (
          <div className="bg-red-100 text-red-700 px-4 py-2 rounded mb-4 text-sm text-center">
            {error}
          </div>
        )}
        {success && (
          <div className="bg-green-100 text-green-700 px-4 py-2 rounded mb-4 text-sm text-center">
            {success}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-3">
          <input
            name="nombre"
            type="text"
            value={form.nombre}
            onChange={handleChange}
            placeholder="Nombre"
            className="w-full rounded-lg bg-gray-100 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-600"
            required
          />
          <input
            name="apellido"
            type="text"
            value={form.apellido}
            onChange={handleChange}
            placeholder="Apellido"
            className="w-full rounded-lg bg-gray-100 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-600"
            required
          />
          <input
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Correo electrónico"
            className="w-full rounded-lg bg-gray-100 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-600"
            required
          />
          <input
            name="password"
            type="password"
            value={form.password}
            onChange={handleChange}
            placeholder="Contraseña"
            className="w-full rounded-lg bg-gray-100 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-600"
            required
          />
          <input
            name="confirmPassword"
            type="password"
            value={form.confirmPassword}
            onChange={handleChange}
            placeholder="Confirmar contraseña"
            className="w-full rounded-lg bg-gray-100 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-600"
            required
          />

          <button
            type="submit"
            disabled={!isValid || loading}
            className={`w-full py-3 rounded-lg text-white font-medium transition disabled:opacity-60 ${
              isValid
                ? "bg-gradient-to-r from-cyan-600 to-cyan-700 hover:scale-[1.01]"
                : "bg-gray-300"
            }`}
          >
            {loading ? "Registrando..." : "Registrarse"}
          </button>
        </form>
      </div>
    </div>
  );
}
