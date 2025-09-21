import { useForm } from "react-hook-form"

export default function Aplicacion() {
    const { register: registrar, handleSubmit: manejarEnvio, formState: { errors: errores } } = useForm()
    const enviar = datos => alert(JSON.stringify(datos))
    return (
        <div className="min-h-screen bg-gray-50">
        <header className="border-b bg-white">
            <div className="mx-auto max-w-2xl p-4">
            <h1 className="text-2xl font-bold">Parte 1: Tailwind y React Hook Form</h1>
            <p className="text-sm text-gray-600">Rama: parte-1</p>
            </div>
        </header>
        <main className="mx-auto max-w-md p-6">
            <form className="space-y-4" onSubmit={manejarEnvio(enviar)}>
            <div>
                <label className="block text-sm font-medium">Usuario</label>
                <input
                className="mt-1 w-full rounded-lg border px-3 py-2 outline-none focus:ring"
                {...registrar("usuario", { required: "El usuario es obligatorio", minLength: { value: 3, message: "Mínimo 3 caracteres" } })}
                placeholder="tu_usuario"
                />
                {errores.usuario && <p className="mt-1 text-sm text-red-600">{errores.usuario.message}</p>}
            </div>
            <div>
                <label className="block text-sm font-medium">Correo</label>
                <input
                className="mt-1 w-full rounded-lg border px-3 py-2 outline-none focus:ring"
                {...registrar("correo", { required: "El correo es obligatorio", pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "Formato inválido" } })}
                placeholder="correo@ejemplo.com"
                />
                {errores.correo && <p className="mt-1 text-sm text-red-600">{errores.correo.message}</p>}
            </div>
            <div>
                <label className="block text-sm font-medium">Contraseña</label>
                <input
                type="password"
                className="mt-1 w-full rounded-lg border px-3 py-2 outline-none focus:ring"
                {...registrar("contraseña", { required: "La contraseña es obligatoria", minLength: { value: 6, message: "Mínimo 6 caracteres" } })}
                placeholder="********"
                />
                {errores.contraseña && <p className="mt-1 text-sm text-red-600">{errores.contraseña.message}</p>}
            </div>
            <button type="submit" className="w-full rounded-lg bg-black px-4 py-2 font-semibold text-white hover:opacity-90">Enviar</button>
            </form>
        </main>
        <footer className="mx-auto max-w-2xl p-6 text-center text-xs text-gray-500">© {new Date().getFullYear()} Parte 1</footer>
        </div>
    )
}
