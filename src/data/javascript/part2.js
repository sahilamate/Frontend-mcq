export const part2 = [
  {
    id: 'JS-031',
    subject: 'JavaScript',
    topic: 'Scope',
    difficulty: 'Easy',
    type: 'Conceptual',
    question: 'What is block scope in JavaScript?',
    options: [
      'Variables declared inside `{}` with `let` or `const` are only accessible inside that block',
      'Variables declared with `var` are restricted to `{}` blocks',
      'Functions cannot access variables outside their own body',
      'Variables declared anywhere in a file are only visible inside `if` blocks'
    ],
    correctAnswer: 0,
    explanation: '`let` and `const` are block-scoped, meaning they only exist within the nearest enclosing `{ ... }` pair (such as an `if`, `for`, or standalone block).',
    optionExplanations: [
      'Correct: `let` and `const` stay confined to their `{}` block.',
      '`var` ignores `{}` blocks like `if` or `for` and is function-scoped.',
      'Functions can access variables from outer lexical scopes.',
      'Top-level variables are accessible throughout the module or script.'
    ]
  },
  {
    id: 'JS-032',
    subject: 'JavaScript',
    topic: 'Hoisting',
    difficulty: 'Easy',
    type: 'Code Output',
    question: 'What is logged when accessing a `var` variable before its declaration?',
    code: `console.log(msg);
var msg = "Hi";`,
    options: ['"Hi"', 'undefined', 'ReferenceError', 'null'],
    correctAnswer: 1,
    explanation: '`var` declarations are hoisted to the top of their scope and initialized with `undefined`. The assignment `"Hi"` happens later on line 2.',
    optionExplanations: [
      'The value `"Hi"` is not assigned until line 2.',
      'Correct: `var msg` is hoisted and initialized to `undefined`.',
      '`let` and `const` throw a `ReferenceError` in the Temporal Dead Zone, but `var` does not.',
      '`var` initializes to `undefined`, not `null`.'
    ]
  },
  {
    id: 'JS-033',
    subject: 'JavaScript',
    topic: 'Closures',
    difficulty: 'Easy',
    type: 'Conceptual',
    question: 'What is a closure in JavaScript?',
    options: [
      'A function bundled together with references to its surrounding lexical environment',
      'A way to immediately terminate a loop',
      'A syntax error caused by missing a closing brace',
      'A built-in method to freeze an object'
    ],
    correctAnswer: 0,
    explanation: 'A closure is created when an inner function remembers and accesses variables from its outer function even after the outer function has finished executing.',
    optionExplanations: [
      'Correct: A closure preserves access to outer scope variables.',
      'Terminating a loop is done with `break`, not a closure.',
      'Closures are a core language feature, not a syntax error.',
      'Freezing an object is done with `Object.freeze()`.'
    ]
  },
  {
    id: 'JS-034',
    subject: 'JavaScript',
    topic: 'Arrays',
    difficulty: 'Easy',
    type: 'Code Output',
    question: 'What does `arr.length` print after this code runs?',
    code: `const arr = [10, 20, 30];
arr.push(40);
console.log(arr.length);`,
    options: ['3', '4', '40', 'undefined'],
    correctAnswer: 1,
    explanation: '`push()` adds `40` to the end of `arr` and updates its length from `3` to `4`.',
    optionExplanations: [
      '`push()` mutates the array, increasing its length.',
      'Correct: The array now has 4 elements: `[10, 20, 30, 40]`.',
      '`40` is the value added, not the length.',
      'Arrays always have a numeric `length` property.'
    ]
  },
  {
    id: 'JS-035',
    subject: 'JavaScript',
    topic: 'Array Methods',
    difficulty: 'Easy',
    type: 'Conceptual',
    question: 'Which array method checks if at least one element in an array passes a test and returns a boolean?',
    options: ['every()', 'some()', 'find()', 'filter()'],
    correctAnswer: 1,
    explanation: '`some()` returns `true` as soon as one element satisfies the callback condition, and `false` otherwise.',
    optionExplanations: [
      '`every()` returns `true` only if ALL elements pass the test.',
      'Correct: `some()` tests whether at least one element passes.',
      '`find()` returns the first matching element itself, not a boolean.',
      '`filter()` returns a new array of matching elements.'
    ]
  },
  {
    id: 'JS-036',
    subject: 'JavaScript',
    topic: 'Objects',
    difficulty: 'Easy',
    type: 'Code Output',
    question: 'How do you dynamically access a property whose name is stored in a variable `key`?',
    code: `const user = { name: "Kabir", role: "Dev" };
const key = "role";`,
    options: ['user.key', 'user[key]', 'user->key', 'user::key'],
    correctAnswer: 1,
    explanation: 'Bracket notation (`user[key]`) evaluates the variable `key` (`"role"`) to access `user["role"]`, whereas dot notation (`user.key`) looks for a literal `"key"` property.',
    optionExplanations: [
      '`user.key` looks for a property literally named `"key"`, returning `undefined`.',
      'Correct: Bracket notation evaluates the expression inside `[]`.',
      '`->` is not valid JavaScript property access syntax.',
      '`::` is not valid JavaScript property access syntax.'
    ]
  },
  {
    id: 'JS-037',
    subject: 'JavaScript',
    topic: 'Object Methods',
    difficulty: 'Easy',
    type: 'Code Output',
    question: 'What does `Object.keys(car)` return?',
    code: `const car = { brand: "Toyota", year: 2024 };
console.log(Object.keys(car));`,
    options: [
      '["Toyota", 2024]',
      '["brand", "year"]',
      '[["brand", "Toyota"], ["year", 2024]]',
      '2'
    ],
    correctAnswer: 1,
    explanation: '`Object.keys()` returns an array of an object\'s own enumerable property names (keys).',
    optionExplanations: [
      'That is what `Object.values(car)` returns.',
      'Correct: `Object.keys()` returns `["brand", "year"]`.',
      'That is what `Object.entries(car)` returns.',
      '`Object.keys()` returns an array, not a count.'
    ]
  },
  {
    id: 'JS-038',
    subject: 'JavaScript',
    topic: 'Map, Filter, Reduce',
    difficulty: 'Easy',
    type: 'Code Output',
    question: 'What is the output of this `map` call?',
    code: `const nums = [1, 2, 3];
const doubled = nums.map(n => n * 2);
console.log(doubled);`,
    options: ['[1, 2, 3]', '[2, 4, 6]', '6', '[true, true, true]'],
    correctAnswer: 1,
    explanation: '`map()` creates a new array by calling the callback function on every element and collecting the returned values.',
    optionExplanations: [
      '`map()` transforms each element instead of returning the original values.',
      'Correct: Each number is multiplied by `2`, producing `[2, 4, 6]`.',
      '`reduce()` would be used to sum into `6`, not `map()`.',
      '`n * 2` returns numbers, not booleans.'
    ]
  },
  {
    id: 'JS-039',
    subject: 'JavaScript',
    topic: 'Scope',
    difficulty: 'Medium',
    type: 'Code Output',
    question: 'What does `outer()` print with nested block/function scopes?',
    code: `let x = 10;
function outer() {
  let x = 20;
  function inner() {
    console.log(x);
  }
  inner();
}
outer();`,
    options: ['10', '20', 'undefined', 'ReferenceError'],
    correctAnswer: 1,
    explanation: 'JavaScript uses lexical scoping. `inner()` looks up `x` in its nearest enclosing scope (`outer`), where `x` is `20`, shadowing the global `x = 10`.',
    optionExplanations: [
      'The global `x = 10` is shadowed by `outer`\'s `x = 20`.',
      'Correct: `inner()` finds `x = 20` in `outer()`\'s scope.',
      '`x` is initialized before `inner()` is called.',
      '`x` is in scope inside `inner()`.'
    ]
  },
  {
    id: 'JS-040',
    subject: 'JavaScript',
    topic: 'Hoisting',
    difficulty: 'Medium',
    type: 'Debugging',
    question: 'Why does accessing `score` before its `let` declaration throw a `ReferenceError`?',
    code: `console.log(score);
let score = 100;`,
    options: [
      '`let` variables are never hoisted',
      '`score` is in the Temporal Dead Zone (TDZ) until its declaration is evaluated',
      '`console.log` cannot print `let` variables',
      '`100` is too large to be hoisted'
    ],
    correctAnswer: 1,
    explanation: '`let` and `const` are hoisted to the top of their block, but they remain uninitialized in the Temporal Dead Zone (TDZ) until execution reaches the declaration.',
    optionExplanations: [
      '`let` is actually hoisted, just not initialized.',
      'Correct: Accessing a `let` or `const` variable in its TDZ throws a `ReferenceError`.',
      '`console.log` works with any variable once initialized.',
      'Values have no effect on hoisting.'
    ]
  },
  {
    id: 'JS-041',
    subject: 'JavaScript',
    topic: 'Closures',
    difficulty: 'Medium',
    type: 'Code Output',
    question: 'What will `c1()`, `c1()`, and `c2()` log in this closure counter?',
    code: `function makeCounter() {
  let count = 0;
  return () => ++count;
}
const c1 = makeCounter();
const c2 = makeCounter();
console.log(c1(), c1(), c2());`,
    options: ['1 2 3', '1 2 1', '0 1 0', '1 1 1'],
    correctAnswer: 1,
    explanation: 'Each call to `makeCounter()` creates a new independent closure with its own `count` variable. `c1` increments its own `count` twice (`1`, `2`), while `c2` starts fresh at `1`.',
    optionExplanations: [
      '`c1` and `c2` do not share the same `count` variable.',
      'Correct: `c1` has its own closure (`1`, `2`) and `c2` has a separate one (`1`).',
      'Prefix `++count` increments before returning, so the first call returns `1`.',
      '`c1` mutates its closed-over `count`, so the second call returns `2`.'
    ]
  },
  {
    id: 'JS-042',
    subject: 'JavaScript',
    topic: 'Array Methods',
    difficulty: 'Medium',
    type: 'Interview-based',
    question: 'What is the difference between `slice()` and `splice()` on an array?',
    options: [
      '`slice()` mutates the original array; `splice()` does not',
      '`slice()` returns a shallow copy of a portion without mutating the array; `splice()` mutates the array in place',
      'Both mutate the original array',
      '`splice()` only works on strings'
    ],
    correctAnswer: 1,
    explanation: '`slice(start, end)` is non-mutating and returns a new array. `splice(start, deleteCount, ...items)` modifies the original array by removing or inserting elements.',
    optionExplanations: [
      'This is backwards: `splice()` mutates, `slice()` does not.',
      'Correct: `slice()` is pure/non-mutating; `splice()` modifies the array in place.',
      'Only `splice()` mutates the original array.',
      '`splice()` is an Array method and does not exist on strings.'
    ]
  },
  {
    id: 'JS-043',
    subject: 'JavaScript',
    topic: 'Arrays',
    difficulty: 'Medium',
    type: 'Code Output',
    question: 'What is logged when sorting numbers without a compare function?',
    code: `const nums = [10, 2, 30, 5];
nums.sort();
console.log(nums);`,
    options: ['[2, 5, 10, 30]', '[10, 2, 30, 5]', '[10, 2, 5, 30]', '[30, 10, 5, 2]'],
    correctAnswer: 2,
    explanation: 'By default, `Array.prototype.sort()` converts elements to strings and sorts them lexicographically (`"10"` < `"2"` < `"30"` < `"5"`).',
    optionExplanations: [
      'Numeric sorting requires a compare function like `(a, b) => a - b`.',
      '`sort()` mutates the array and reorders it.',
      'Correct: As strings, `"10"`, `"2"`, `"30"`, `"5"` sort in that exact order.',
      'Default `sort()` is ascending lexicographical, not descending.'
    ]
  },
  {
    id: 'JS-044',
    subject: 'JavaScript',
    topic: 'Objects',
    difficulty: 'Medium',
    type: 'Code Output',
    question: 'What is `a.score` after mutating `b.score`?',
    code: `const a = { score: 10 };
const b = a;
b.score = 25;
console.log(a.score);`,
    options: ['10', '25', 'undefined', 'TypeError'],
    correctAnswer: 1,
    explanation: 'Objects are assigned by reference. Both `a` and `b` point to the exact same object in memory, so changing `b.score` also changes `a.score`.',
    optionExplanations: [
      '`b = a` does not clone the object; it copies the reference.',
      'Correct: `a` and `b` reference the same object, so `a.score` is `25`.',
      '`score` exists and was updated to `25`.',
      'Mutating a property on a `const` object is allowed.'
    ]
  },
  {
    id: 'JS-045',
    subject: 'JavaScript',
    topic: 'Object Methods',
    difficulty: 'Medium',
    type: 'Conceptual',
    question: 'What happens if you try to modify a property on an object after calling `Object.freeze(obj)`?',
    options: [
      'The property updates normally',
      'The change is silently ignored in non-strict mode, or throws a `TypeError` in strict mode',
      'The property is deleted instead',
      '`Object.freeze` also deeply freezes all nested objects automatically'
    ],
    correctAnswer: 1,
    explanation: '`Object.freeze()` makes an object\'s own properties non-writable and non-configurable. Attempting to change them fails silently in sloppy mode or throws a `TypeError` in strict mode.',
    optionExplanations: [
      'Frozen objects cannot have their top-level properties reassigned.',
      'Correct: Writes fail silently in non-strict mode and throw `TypeError` in strict mode.',
      'Properties cannot be deleted from a frozen object either.',
      '`Object.freeze()` is shallow—nested objects are not frozen unless frozen recursively.'
    ]
  },
  {
    id: 'JS-046',
    subject: 'JavaScript',
    topic: 'Map, Filter, Reduce',
    difficulty: 'Medium',
    type: 'Code Output',
    question: 'What does this `reduce` call return?',
    code: `const nums = [2, 3, 4];
const total = nums.reduce((acc, curr) => acc + curr, 10);
console.log(total);`,
    options: ['9', '19', '24', '10'],
    correctAnswer: 1,
    explanation: 'The accumulator `acc` starts at the initial value `10`. Adding `2`, `3`, and `4` gives `10 + 2 + 3 + 4 = 19`.',
    optionExplanations: [
      '`9` is the sum without the initial value `10`.',
      'Correct: `10 + 2 + 3 + 4` equals `19`.',
      'That would be multiplication (`2 * 3 * 4`), not addition.',
      'The callback adds each element to `acc`.'
    ]
  },
  {
    id: 'JS-047',
    subject: 'JavaScript',
    topic: 'Map, Filter, Reduce',
    difficulty: 'Medium',
    type: 'Code Output',
    question: 'What is the output when chaining `filter` and `map`?',
    code: `const items = [1, 2, 3, 4, 5];
const res = items
  .filter(n => n % 2 === 0)
  .map(n => n * 10);
console.log(res);`,
    options: ['[10, 20, 30, 40, 50]', '[20, 40]', '[2, 4]', '[10, 30, 50]'],
    correctAnswer: 1,
    explanation: '`filter()` keeps only even numbers `[2, 4]`, and `map()` multiplies each of them by `10`, returning `[20, 40]`.',
    optionExplanations: [
      '`filter` removes odd numbers before `map` runs.',
      'Correct: Even numbers `2` and `4` become `20` and `40`.',
      '`map` multiplies the filtered numbers by `10`.',
      '`n % 2 === 0` keeps even numbers, not odd numbers.'
    ]
  },
  {
    id: 'JS-048',
    subject: 'JavaScript',
    topic: 'Array Methods',
    difficulty: 'Medium',
    type: 'Code Output',
    question: 'What does `find()` return when no element matches the condition?',
    code: `const users = [{ id: 1 }, { id: 2 }];
const match = users.find(u => u.id === 5);
console.log(match);`,
    options: ['null', 'undefined', '[]', '-1'],
    correctAnswer: 1,
    explanation: '`Array.prototype.find()` returns the first matching element, or `undefined` if no element satisfies the callback.',
    optionExplanations: [
      '`find()` returns `undefined`, not `null`.',
      'Correct: No user has `id === 5`, so `find()` returns `undefined`.',
      '`filter()` returns `[]`, whereas `find()` returns `undefined`.',
      '`findIndex()` returns `-1`, whereas `find()` returns `undefined`.'
    ]
  },
  {
    id: 'JS-049',
    subject: 'JavaScript',
    topic: 'Hoisting',
    difficulty: 'Medium',
    type: 'Code Output',
    question: 'What happens when calling a `var` function expression before its assignment?',
    code: `sayHi();
var sayHi = function() {
  console.log("Hello");
};`,
    options: ['"Hello"', 'undefined', 'TypeError: sayHi is not a function', 'ReferenceError'],
    correctAnswer: 2,
    explanation: '`var sayHi` is hoisted and initialized to `undefined`. Calling `undefined()` on line 1 throws a `TypeError: sayHi is not a function`.',
    optionExplanations: [
      'Function expressions are not hoisted with their function body.',
      'Invoking `undefined` as a function throws an error rather than returning `undefined`.',
      'Correct: `sayHi` is `undefined` at call time, so `sayHi()` throws a `TypeError`.',
      'Because `var sayHi` is hoisted, it exists (as `undefined`), so it is a `TypeError`, not a `ReferenceError`.'
    ]
  },
  {
    id: 'JS-050',
    subject: 'JavaScript',
    topic: 'Object Methods',
    difficulty: 'Medium',
    type: 'Code Output',
    question: 'What does `Object.assign({}, a, b)` produce here?',
    code: `const a = { x: 1, y: 2 };
const b = { y: 9, z: 3 };
const merged = Object.assign({}, a, b);
console.log(merged);`,
    options: [
      '{ x: 1, y: 2, z: 3 }',
      '{ x: 1, y: 9, z: 3 }',
      '{ y: 9, z: 3 }',
      'Throws a TypeError'
    ],
    correctAnswer: 1,
    explanation: '`Object.assign()` copies properties from left to right into the target `{}`. Later sources overwrite earlier keys, so `b.y` (`9`) overwrites `a.y` (`2`).',
    optionExplanations: [
      '`b.y` overwrites `a.y` because `b` comes after `a`.',
      'Correct: `merged` has `x: 1`, `y: 9`, `z: 3`.',
      'Properties from `a` (`x: 1`) are also copied into `{}`.',
      'Merging plain objects with `Object.assign` is valid.'
    ]
  },
  {
    id: 'JS-051',
    subject: 'JavaScript',
    topic: 'Scope',
    difficulty: 'Medium',
    type: 'Scenario-based',
    question: 'Why is polluting the global scope considered bad practice in web applications?',
    options: [
      'Global variables are automatically deleted after 5 seconds',
      'Different scripts or libraries can accidentally overwrite each other\'s variables and cause naming collisions',
      'Functions cannot read global variables inside `if` statements',
      'Global variables cannot hold arrays or objects'
    ],
    correctAnswer: 1,
    explanation: 'When multiple scripts share the global namespace, variables with the same name collide and overwrite each other, leading to hard-to-debug bugs.',
    optionExplanations: [
      'Global variables stay in memory for the lifetime of the page.',
      'Correct: Shared global names cause collisions and unexpected overwrites.',
      'Functions can read global variables from anywhere.',
      'Global variables can hold any data type.'
    ]
  },
  {
    id: 'JS-052',
    subject: 'JavaScript',
    topic: 'Closures',
    difficulty: 'Hard',
    type: 'Code Output',
    question: 'What does this `let`-based loop of closures print?',
    code: `function createFuncs() {
  const fns = [];
  for (let i = 0; i < 3; i++) {
    fns.push(() => i);
  }
  return fns;
}
const list = createFuncs();
console.log(list[0](), list[1](), list[2]());`,
    options: ['3 3 3', '0 1 2', '2 2 2', 'undefined undefined undefined'],
    correctAnswer: 1,
    explanation: 'Because `let i` is block-scoped, JavaScript creates a fresh binding for `i` on each iteration of the `for` loop. Each arrow function closes over its own iteration\'s `i`.',
    optionExplanations: [
      '`3 3 3` would happen with `var i`, not `let i`.',
      'Correct: Each iteration with `let` gets its own `i` binding (`0`, `1`, `2`).',
      'Each function captures its own iteration value.',
      '`i` is properly bound in each closure.'
    ]
  },
  {
    id: 'JS-053',
    subject: 'JavaScript',
    topic: 'Hoisting',
    difficulty: 'Hard',
    type: 'Tricky',
    question: 'What is logged inside `demo()` when a local `var x` shadows a global `var x`?',
    code: `var x = 1;
function demo() {
  console.log(x);
  var x = 2;
}
demo();`,
    options: ['1', '2', 'undefined', 'ReferenceError'],
    correctAnswer: 2,
    explanation: 'Inside `demo()`, `var x` is hoisted to the top of `demo`, shadowing the outer `x = 1`. At `console.log(x)`, the local `x` exists but is still `undefined`.',
    optionExplanations: [
      'The local `var x` shadows the global `x = 1` throughout the entire function.',
      'The assignment `x = 2` happens after `console.log(x)`.',
      'Correct: Local `var x` is hoisted to the top of `demo()` with value `undefined`.',
      '`var` does not have a Temporal Dead Zone, so no `ReferenceError` is thrown.'
    ]
  },
  {
    id: 'JS-054',
    subject: 'JavaScript',
    topic: 'Closures',
    difficulty: 'Hard',
    type: 'Interview-based',
    question: 'How are closures commonly used to implement data privacy (encapsulation) in JavaScript?',
    options: [
      'By declaring variables with `private var` inside a function',
      'By keeping state variables inside an outer function and returning only methods that read or update them',
      'By storing variables in `window` with an underscore prefix',
      'By using `JSON.stringify` on all local variables'
    ],
    correctAnswer: 1,
    explanation: 'Variables inside an outer function cannot be accessed directly from outside. Returning methods that close over those variables exposes a controlled public API while keeping the state private.',
    optionExplanations: [
      '`private var` is not valid JavaScript syntax.',
      'Correct: Returned inner functions act as privileged methods accessing private outer variables.',
      'An underscore on `window` is just a naming convention; it is still publicly accessible.',
      '`JSON.stringify` only serializes data to a string.'
    ]
  },
  {
    id: 'JS-055',
    subject: 'JavaScript',
    topic: 'Map, Filter, Reduce',
    difficulty: 'Hard',
    type: 'Code Output',
    question: 'What does this `reduce` expression output?',
    code: `const words = ["a", "bb", "ccc", "dd"];
const grouped = words.reduce((acc, w) => {
  const len = w.length;
  acc[len] = (acc[len] || 0) + 1;
  return acc;
}, {});
console.log(grouped);`,
    options: [
      '{ 1: 1, 2: 2, 3: 1 }',
      '{ a: 1, bb: 2, ccc: 3, dd: 2 }',
      '[1, 2, 3, 2]',
      'Throws a TypeError'
    ],
    correctAnswer: 0,
    explanation: '`reduce` builds a frequency map of word lengths: `"a"` (len 1 -> 1), `"bb"` and `"dd"` (len 2 -> 2), `"ccc"` (len 3 -> 1).',
    optionExplanations: [
      'Correct: Counts how many words have each length (`1`: 1, `2`: 2, `3`: 1).',
      'The keys are `w.length`, not the words themselves.',
      'The initial value is `{}`, so `grouped` is an object, not an array.',
      '`(acc[len] || 0) + 1` safely initializes missing keys to `0` before adding `1`.'
    ]
  },
  {
    id: 'JS-056',
    subject: 'JavaScript',
    topic: 'Arrays',
    difficulty: 'Hard',
    type: 'Tricky',
    question: 'What happens to `arr` after setting `arr.length = 2`?',
    code: `const arr = [10, 20, 30, 40];
arr.length = 2;
console.log(arr[2], arr);`,
    options: [
      '30 [10, 20, 30, 40]',
      'undefined [10, 20]',
      'null [10, 20, null, null]',
      'Throws a TypeError because `length` is read-only'
    ],
    correctAnswer: 1,
    explanation: 'An array\'s `length` property is writable. Decreasing `arr.length` to `2` truncates the array, permanently removing elements at index `2` and above.',
    optionExplanations: [
      'Setting `length` to a smaller number actually removes trailing elements.',
      'Correct: The array is truncated to `[10, 20]`, so `arr[2]` is `undefined`.',
      'Elements are removed, not replaced with `null`.',
      '`array.length` is writable in JavaScript.'
    ]
  },
  {
    id: 'JS-057',
    subject: 'JavaScript',
    topic: 'Array Methods',
    difficulty: 'Hard',
    type: 'Code Output',
    question: 'What does `flatMap` return here?',
    code: `const res = [1, 2, 3].flatMap(n => [n, n * 2]);
console.log(res);`,
    options: [
      '[[1, 2], [2, 4], [3, 6]]',
      '[1, 2, 2, 4, 3, 6]',
      '[1, 2, 3]',
      '[2, 4, 6]'
    ],
    correctAnswer: 1,
    explanation: '`flatMap()` first maps each element using the callback (producing `[1, 2]`, `[2, 4]`, `[3, 6]`) and then flattens the result by one level into `[1, 2, 2, 4, 3, 6]`.',
    optionExplanations: [
      'That would be the output of `.map()`, without flattening.',
      'Correct: `flatMap()` maps and flattens one level deep.',
      'The callback returns two numbers per input element.',
      'Both `n` and `n * 2` are included in the returned arrays.'
    ]
  },
  {
    id: 'JS-058',
    subject: 'JavaScript',
    topic: 'Objects',
    difficulty: 'Hard',
    type: 'Tricky',
    question: 'What is logged when two different objects are used as keys on a plain object?',
    code: `const obj = {};
const key1 = { id: 1 };
const key2 = { id: 2 };
obj[key1] = "First";
obj[key2] = "Second";
console.log(obj[key1]);`,
    options: ['"First"', '"Second"', 'undefined', 'TypeError'],
    correctAnswer: 1,
    explanation: 'Plain object keys are converted to strings. Both `key1.toString()` and `key2.toString()` produce `"[object Object]"`, so `obj[key2]` overwrites `obj[key1]`.',
    optionExplanations: [
      '`obj[key2]` overwrote the same `"[object Object]"` key.',
      'Correct: Both object keys stringify to `"[object Object]"`, so the second assignment overwrites the first.',
      'The property exists under `"[object Object]"`.',
      'Using an object as a key does not throw; it calls `toString()`. (Use `Map` for object keys.)'
    ]
  },
  {
    id: 'JS-059',
    subject: 'JavaScript',
    topic: 'Hoisting',
    difficulty: 'Hard',
    type: 'Tricky',
    question: 'What does `typeof` return for an undeclared variable vs. a `let` variable in the TDZ?',
    code: `console.log(typeof undeclaredVar);
console.log(typeof declaredLater);
let declaredLater = 5;`,
    options: [
      '"undefined", "undefined"',
      '"undefined", ReferenceError',
      'ReferenceError, ReferenceError',
      '"object", "number"'
    ],
    correctAnswer: 1,
    explanation: '`typeof` on a completely undeclared identifier safely returns `"undefined"`. However, `declaredLater` is hoisted in the Temporal Dead Zone (TDZ), so `typeof declaredLater` throws a `ReferenceError`.',
    optionExplanations: [
      '`typeof` is NOT safe on a `let`/`const` variable while it is in the TDZ.',
      'Correct: `typeof undeclaredVar` is `"undefined"`, while `typeof declaredLater` throws `ReferenceError`.',
      '`typeof` does not throw for an undeclared variable.',
      '`declaredLater` is not initialized yet when `typeof` runs.'
    ]
  },
  {
    id: 'JS-060',
    subject: 'JavaScript',
    topic: 'Scope',
    difficulty: 'Hard',
    type: 'Code Output',
    question: 'What is the output when `foo()` is defined globally and called inside `bar()`?',
    code: `let a = 1;
function foo() {
  console.log(a);
}
function bar() {
  let a = 2;
  foo();
}
bar();`,
    options: ['1', '2', 'undefined', 'ReferenceError'],
    correctAnswer: 0,
    explanation: 'JavaScript uses lexical (static) scope, not dynamic scope. `foo` was defined in the global scope where `a` is `1`, regardless of being called inside `bar()`.',
    optionExplanations: [
      'Correct: `foo()` resolves `a` based on where `foo` was defined (global scope, `a = 1`), not where it was called.',
      '`2` would only be printed in a dynamically scoped language.',
      '`a` is initialized in the global scope as `1`.',
      '`a` is accessible from `foo`.'
    ]
  }
];
