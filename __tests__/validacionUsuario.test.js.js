const { validarUsuario } = require("../src/validacionUsuario");

describe("Pruebas de validación de usuario", () => {
  test("El perfil de un usuario es válido con una estructura conocida", () => {
    const usuario = { nombre: "Test User", email: "testuser@example.com" };

    const resultado = validarUsuario(usuario);

    expect(resultado).toHaveProperty("esValido", true);
    expect(Array.isArray(resultado.errores)).toBe(true);
    expect(resultado.errores).toHaveLength(0);
  });

  test("Un usuario con email inválido lanza un error", () => {
    const usuario = { nombre: "Test User" };

    expect(() => validarUsuario(usuario)).toThrow("email");
  });
});
