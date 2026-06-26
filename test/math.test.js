const { add, multiply } = require('../src/math');

test('add returns the sum of two numbers', () => {
  expect(add(2, 3)).toBe(5);
});

test('add works with negative numbers', () => {
  expect(add(-1, -4)).toBe(-5);
});

test('multiply returns the product of two numbers', () => {
  expect(multiply(2, 3)).toBe(6);
});
