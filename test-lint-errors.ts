// ESLint error: using eval (disallowed)
eval("console.log('evil')");

// Prettier errors: inconsistent formatting
const obj = {  a: 1, b: 2  };
const arr = [1, 2, 3,];
function badlyFormatted( a , b ) { return a + b; }