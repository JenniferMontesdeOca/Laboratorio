// Función para validar un usuario
function validarUsuario(usuario) {
  if (!usuario || typeof usuario !== "object") {
    throw new Error("El usuario debe ser un objeto válido");
  }

  const { nombre, email } = usuario;
  const errores = [];

  if (!nombre || typeof nombre !== "string") {
    errores.push("El nombre es obligatorio y debe ser un string");
  }

  if (!email) {
    throw new Error("El campo email es obligatorio");
  }

  // Validar formato de email (regex básico)
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    errores.push("El email no tiene un formato válido");
  }

  return {
    esValido: errores.length === 0,
    errores,
  };
}

module.exports = { validarUsuario };
