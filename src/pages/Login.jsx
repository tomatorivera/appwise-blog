const Login = () => {
  return (
    <main className="grid place-items-center py-15">
      <h1 className="text-2xl font-bold">Iniciar sesión</h1>

      <form className="w-80 flex flex-col py-3 gap-3">
        <input
          type="email"
          name="mail"
          id="mail"
          placeholder="Correo electrónico"
          aria-label="Ingrese su correo electrónico"
          required
          className="bg-white rounded-md border border-gray-300 py-2 px-3 focus:outline-0"
        />
        <input
          type="password"
          name="pass"
          id="pass"
          placeholder="Contraseña"
          aria-label="Ingrese su contraseña"
          required
          className="bg-white rounded-md border border-gray-300 py-2 px-3 focus:outline-0"
        />
        <input
          type="submit"
          value="Entrar"
          className="text-white bg-blue-800 rounded-md py-2 px-3 hover:bg-blue-600 transition-colors cursor-pointer"
        />
      </form>

      <p className="text-gray-700">
        ¿No tienes cuenta?{' '}
        <a href="#" className="underline text-blue-800">
          Registrate
        </a>
      </p>
    </main>
  )
}

export default Login
