const { login } = require('./auth');

test('Debe permitir el acceso a Andre con su clave real', () => {
  const resultado = login("andre.perez@gmail.com", "123456789");
  expect(resultado).toBe("Bienvenido, Andre");
});

test('Debe rechazar si la contraseña está mal', () => {
  const resultado = login("andre.perez@gmail.com", "clave_falsa");
  expect(resultado).toBe("Credenciales incorrectas");
});

test('Debe rechazar si el correo no es el de Andre', () => {
  const resultado = login("impostor@gmail.com", "123456789");
  expect(resultado).toBe("Credenciales incorrectas");
});

test('Debe avisar si no se envían datos', () => {
  const resultado = login("", "");
  expect(resultado).toBe("Faltan datos");
});