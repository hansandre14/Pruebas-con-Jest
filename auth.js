function login(email, password) {
  if (!email || !password) {
    return "Faltan datos";
  }

  const usuarioCorrecto = "andre.perez@gmail.com";
  const passwordCorrecto = "123456789";


  if (email === usuarioCorrecto && password === passwordCorrecto) {
    return "Bienvenido, Andre"; 
  } else {
    return "Credenciales incorrectas";
  }
}

module.exports = { login };