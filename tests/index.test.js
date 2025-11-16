const { isEven } = require('../src/index');

test('4 es par', () => {
  expect(isEven(4)).toBe(true);
});

test('5 no es par', () => {
  expect(isEven(5)).toBe(false);
});
