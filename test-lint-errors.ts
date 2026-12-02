// ESLint error: using var (disallowed by eslint-config-next)
const oldStyleVariable = 'this triggers eslint error';

// Prettier errors: inconsistent formatting
const obj = { a: 1, b: 2 };
const arr = [1, 2, 3];
function badlyFormatted(a, b) {
  return a + b;
}
