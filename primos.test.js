const { esPrimo } = require('./primos');

test('el 2 debe ser primo (caso único par)', () => {
  expect(esPrimo(2)).toBe(true);
});

test('el 10 NO debe ser primo', () => {
  expect(esPrimo(10)).toBe(false);
});

test('el 0 NO debe ser primo', () => {
  expect(esPrimo(0)).toBe(false);
});

test('el 29 debe ser primo', () => {
  expect(esPrimo(29)).toBe(true);
});
