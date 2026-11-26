export const part3 = [
  {
    id: 'JS-061',
    subject: 'JavaScript',
    topic: 'Destructuring',
    difficulty: 'Easy',
    type: 'Code Output',
    question: 'What is logged when skipping an element in array destructuring?',
    code: `const [first, , third] = [10, 20, 30];
console.log(first, third);`,
    options: ['10 20', '10 30', '20 30', 'undefined 30'],
    correctAnswer: 1,
    explanation: 'Leaving an empty slot between commas in array destructuring skips that element (`20`), assigning `10` to `first` and `30` to `third`.',
    optionExplanations: [
      'The second element `20` is skipped by the extra comma.',
      'Correct: `first` is `10` and `third` is `30`.',
      '`first` gets index 0, which is `10`.',
      '`first` is properly assigned `10`.'
    ]
  },
  {
    id: 'JS-062',
    subject: 'JavaScript',
    topic: 'Spread and Rest',
    difficulty: 'Easy',
    type: 'Code Output',
    question: 'What does the spread operator do in this code?',
    code: `const a = [1, 2];
const b = [...a, 3, 4];
console.log(b);`,
    options: ['[[1, 2], 3, 4]', '[1, 2, 3, 4]', '[3, 4]', 'SyntaxError'],
    correctAnswer: 1,
    explanation: 'The spread operator (`...a`) expands the elements of `a` (`1, 2`) into the new array literal `b`.',
    optionExplanations: [
      'Without `...`, `[a, 3, 4]` would nest `[1, 2]`; `...a` flattens it into `b`.',
      'Correct: `b` becomes `[1, 2, 3, 4]`.',
      '`a`\'s elements are included at the start.',
      'Array spread syntax is standard ES6.'
    ]
  },
  {
    id: 'JS-063',
    subject: 'JavaScript',
    topic: 'this Keyword',
    difficulty: 'Easy',
    type: 'Code Output',
    question: 'What does `person.greet()` log?',
    code: `const person = {
  name: "Ananya",
  greet() {
    console.log("Hi, " + this.name);
  }
};
person.greet();`,
    options: ['"Hi, undefined"', '"Hi, Ananya"', '"Hi, "', 'ReferenceError'],
    correctAnswer: 1,
    explanation: 'When a method is called on an object (`person.greet()`), `this` inside `greet` refers to the object before the dot (`person`).',
    optionExplanations: [
      '`this` is bound to `person`, so `this.name` is `"Ananya"`.',
      'Correct: `this` refers to `person`, logging `"Hi, Ananya"`.',
      '`person.name` is `"Ananya"`, not empty.',
      '`this` is a valid keyword inside object methods.'
    ]
  },
  {
    id: 'JS-064',
    subject: 'JavaScript',
    topic: 'Prototypes',
    difficulty: 'Easy',
    type: 'Conceptual',
    question: 'In JavaScript, what happens when you access a property on an object that does not exist directly on the object?',
    options: [
      'JavaScript immediately throws a `ReferenceError`',
      'JavaScript looks up the prototype chain until it finds the property or reaches `null`',
      'JavaScript creates the property with value `0`',
      'JavaScript searches all global variables'
    ],
    correctAnswer: 1,
    explanation: 'Every object has an internal `[[Prototype]]` link. If a property is not found on the object itself, the engine walks up the prototype chain until it finds it or reaches `null` (returning `undefined`).',
    optionExplanations: [
      'Missing object properties return `undefined` rather than throwing.',
      'Correct: Property lookup follows the prototype chain.',
      'JavaScript does not auto-create missing properties on read.',
      'Object property lookup never searches lexical scope or global variables.'
    ]
  },
  {
    id: 'JS-065',
    subject: 'JavaScript',
    topic: 'Classes',
    difficulty: 'Easy',
    type: 'Conceptual',
    question: 'Which method inside an ES6 `class` runs automatically when you create a new instance with `new`?',
    options: ['init()', 'constructor()', 'setup()', 'create()'],
    correctAnswer: 1,
    explanation: 'The `constructor()` method is a special class method that is automatically invoked when `new ClassName()` is called to initialize the new object.',
    optionExplanations: [
      '`init()` is just a regular method name unless you call it manually.',
      'Correct: `constructor()` initializes new class instances.',
      '`setup()` is not a built-in JavaScript class hook.',
      '`create()` is not a built-in class constructor.'
    ]
  },
  {
    id: 'JS-066',
    subject: 'JavaScript',
    topic: 'Inheritance',
    difficulty: 'Easy',
    type: 'Conceptual',
    question: 'Which keyword is used to make one class inherit from another class in ES6?',
    options: ['implements', 'inherits', 'extends', 'prototype'],
    correctAnswer: 2,
    explanation: 'In ES6 class syntax, `class Child extends Parent {}` sets up inheritance between `Child` and `Parent`.',
    optionExplanations: [
      '`implements` is used in TypeScript/Java for interfaces, not JS class inheritance.',
      '`inherits` is not a JavaScript keyword.',
      'Correct: `extends` creates a subclass.',
      '`prototype` is a property on constructor functions, not the class inheritance keyword.'
    ]
  },
  {
    id: 'JS-067',
    subject: 'JavaScript',
    topic: 'ES6+',
    difficulty: 'Easy',
    type: 'Code Output',
    question: 'What is the output of this template literal?',
    code: `const item = "Coffee";
const price = 120;
console.log(\`\${item}: ₹\${price * 2}\`);`,
    options: [
      '"${item}: ₹${price * 2}"',
      '"Coffee: ₹240"',
      '"Coffee: ₹1202"',
      'SyntaxError'
    ],
    correctAnswer: 1,
    explanation: 'Template literals enclosed in backticks (`` ` ``) evaluate `${...}` expressions and embed their results into the string.',
    optionExplanations: [
      'Backticks interpolate `${...}` expressions rather than printing them literally.',
      'Correct: `item` is `"Coffee"` and `price * 2` is `240`.',
      '`price` is a number, so `120 * 2` is `240`.',
      'Backtick template literals are valid ES6 syntax.'
    ]
  },
  {
    id: 'JS-068',
    subject: 'JavaScript',
    topic: 'Destructuring',
    difficulty: 'Easy',
    type: 'Code Output',
    question: 'What does object destructuring assign to `userName` here?',
    code: `const user = { name: "Dev", age: 21 };
const { name: userName } = user;
console.log(userName);`,
    options: ['undefined', '"name"', '"Dev"', 'ReferenceError'],
    correctAnswer: 2,
    explanation: '`{ name: userName }` extracts the `name` property from `user` and stores it in a new local variable named `userName`.',
    optionExplanations: [
      '`user.name` exists and is `"Dev"`.',
      '`name` is the property key, not the value.',
      'Correct: `userName` is a renamed variable holding `"Dev"`.',
      '`userName` is declared by the destructuring assignment.'
    ]
  },
  {
    id: 'JS-069',
    subject: 'JavaScript',
    topic: 'Spread and Rest',
    difficulty: 'Medium',
    type: 'Code Output',
    question: 'What is logged by this rest parameter function?',
    code: `function sum(first, ...rest) {
  return first + rest.length;
}
console.log(sum(10, 20, 30, 40));`,
    options: ['100', '13', '14', '40'],
    correctAnswer: 1,
    explanation: '`first` receives `10`, and the rest parameter `...rest` collects the remaining arguments `[20, 30, 40]` into an array of length `3`. `10 + 3 = 13`.',
    optionExplanations: [
      'The function adds `first` and `rest.length`, not all numbers.',
      'Correct: `10 + 3` equals `13`.',
      '`10` is captured by `first`, so `rest` only has 3 items.',
      '`rest.length` is `3`, not `30`.'
    ]
  },
  {
    id: 'JS-070',
    subject: 'JavaScript',
    topic: 'Destructuring',
    difficulty: 'Medium',
    type: 'Code Output',
    question: 'What is logged when destructuring with a default value?',
    code: `const settings = { theme: undefined, fontSize: 16 };
const { theme = "dark", fontSize = 14 } = settings;
console.log(theme, fontSize);`,
    options: ['undefined 16', '"dark" 16', '"dark" 14', 'undefined 14'],
    correctAnswer: 1,
    explanation: 'Destructuring default values trigger when the property is missing OR its value is `undefined`. Since `theme` is `undefined`, it defaults to `"dark"`, while `fontSize` is `16`.',
    optionExplanations: [
      'Default values are used when a property is `undefined`.',
      'Correct: `theme` falls back to `"dark"`, and `fontSize` keeps `16`.',
      '`fontSize` is defined as `16`, so its default `14` is not used.',
      '`theme` uses its default `"dark"`.'
    ]
  },
  {
    id: 'JS-071',
    subject: 'JavaScript',
    topic: 'this Keyword',
    difficulty: 'Medium',
    type: 'Debugging',
    question: 'Why does `greetFn()` log `"Hi, undefined"` instead of `"Hi, Sam"`?',
    code: `const user = {
  name: "Sam",
  greet() {
    console.log("Hi, " + this.name);
  }
};
const greetFn = user.greet;
greetFn();`,
    options: [
      'Object methods cannot use `this`',
      'Detaching `user.greet` and calling it as a standalone function loses its `user` `this` binding',
      '`const` removes the `name` property from `user`',
      '`greetFn` needs `new` before it'
    ],
    correctAnswer: 1,
    explanation: '`this` is determined by how a function is called. Calling `greetFn()` without an object before the dot sets `this` to the global object (or `undefined` in strict mode).',
    optionExplanations: [
      'Methods can use `this` when called as `user.greet()`.',
      'Correct: Calling `greetFn()` directly loses the implicit `user` binding (fixable with `.bind(user)`).',
      '`user.name` is still `"Sam"`.',
      'Using `new` would create a new empty object where `this.name` is still `undefined`.'
    ]
  },
  {
    id: 'JS-072',
    subject: 'JavaScript',
    topic: 'this Keyword',
    difficulty: 'Medium',
    type: 'Interview-based',
    question: 'What is the difference between `call()`, `apply()`, and `bind()`?',
    options: [
      '`call` and `apply` invoke the function immediately with a given `this`; `bind` returns a new function with `this` permanently set',
      '`bind` invokes the function immediately, while `call` returns a new function',
      '`apply` only works on arrow functions',
      'All three return a new function without invoking it'
    ],
    correctAnswer: 0,
    explanation: '`fn.call(obj, a, b)` and `fn.apply(obj, [a, b])` invoke `fn` right away (`apply` takes arguments as an array). `fn.bind(obj, a)` returns a new bound function to call later.',
    optionExplanations: [
      'Correct: `call`/`apply` execute immediately; `bind` creates a bound function for later execution.',
      'This reverses `bind` and `call`.',
      'Arrow functions ignore `this` passed to `call`, `apply`, and `bind`.',
      'Only `bind()` returns a new function without invoking it.'
    ]
  },
  {
    id: 'JS-073',
    subject: 'JavaScript',
    topic: 'Inheritance',
    difficulty: 'Medium',
    type: 'Debugging',
    question: 'Why does this subclass constructor throw a `ReferenceError`?',
    code: `class Animal {
  constructor(name) {
    this.name = name;
  }
}
class Dog extends Animal {
  constructor(name, breed) {
    this.breed = breed;
    super(name);
  }
}`,
    options: [
      'Subclasses cannot have their own `constructor`',
      '`super()` must be called before accessing `this` in a derived class constructor',
      '`Dog` must use `Animal.call(this, name)` instead of `super`',
      '`this.breed` must be declared outside the class'
    ],
    correctAnswer: 1,
    explanation: 'In a class that `extends` another class, `this` is uninitialized until `super()` runs. Accessing `this` before `super()` throws a `ReferenceError`.',
    optionExplanations: [
      'Subclasses can define a `constructor` as long as they call `super()`.',
      'Correct: Always call `super(...)` before using `this` in a subclass constructor.',
      '`Animal.call(this)` is the ES5 pattern and throws an error on ES6 classes.',
      'Instance properties like `this.breed` belong in the constructor (after `super()`).'
    ]
  },
  {
    id: 'JS-074',
    subject: 'JavaScript',
    topic: 'Classes',
    difficulty: 'Medium',
    type: 'Code Output',
    question: 'What happens when you call a `static` method on an instance of a class?',
    code: `class MathUtil {
  static add(a, b) {
    return a + b;
  }
}
const m = new MathUtil();
console.log(m.add(2, 3));`,
    options: ['5', 'undefined', 'TypeError: m.add is not a function', 'NaN'],
    correctAnswer: 2,
    explanation: '`static` methods belong to the class itself (`MathUtil.add`), not to instances (`m`), so `m.add` is `undefined` and calling it throws a `TypeError`.',
    optionExplanations: [
      '`MathUtil.add(2, 3)` returns `5`, not `m.add(2, 3)`.',
      'Calling `undefined` as a function throws a `TypeError`.',
      'Correct: Static methods are not inherited by class instances.',
      'The method is not found on `m`.'
    ]
  },
  {
    id: 'JS-075',
    subject: 'JavaScript',
    topic: 'Prototypes',
    difficulty: 'Medium',
    type: 'Code Output',
    question: 'What does `hasOwnProperty` return here?',
    code: `function User(name) {
  this.name = name;
}
User.prototype.role = "Member";
const u = new User("Zoya");
console.log(u.hasOwnProperty("name"), u.hasOwnProperty("role"));`,
    options: ['true true', 'true false', 'false true', 'false false'],
    correctAnswer: 1,
    explanation: '`name` is set directly on `u` (`true`), whereas `role` lives on `User.prototype` (`false` for `hasOwnProperty`, even though `u.role` is `"Member"`).',
    optionExplanations: [
      '`role` is inherited from `User.prototype`, not an own property of `u`.',
      'Correct: `name` is an own property (`true`), `role` is on the prototype (`false`).',
      '`this.name` creates an own property on `u`.',
      '`name` is directly on `u`.'
    ]
  },
  {
    id: 'JS-076',
    subject: 'JavaScript',
    topic: 'ES6+',
    difficulty: 'Medium',
    type: 'Code Output',
    question: 'What does optional chaining (`?.`) return when an intermediate property is `null` or `undefined`?',
    code: `const user = { profile: null };
console.log(user.profile?.email);`,
    options: ['null', 'undefined', 'TypeError', '""'],
    correctAnswer: 1,
    explanation: 'Optional chaining (`?.`) short-circuits and evaluates to `undefined` if the value before `?.` is `null` or `undefined`, avoiding a `TypeError`.',
    optionExplanations: [
      'Even when the left side is `null`, `?.` always short-circuits to `undefined`.',
      'Correct: `user.profile?.email` safely returns `undefined`.',
      'Without `?.`, `user.profile.email` would throw a `TypeError`.',
      'It returns `undefined`, not an empty string.'
    ]
  },
  {
    id: 'JS-077',
    subject: 'JavaScript',
    topic: 'ES6+',
    difficulty: 'Medium',
    type: 'Conceptual',
    question: 'What is the main advantage of using a `Set` over an `Array` when storing tags?',
    options: [
      '`Set` automatically maintains only unique values and has fast `has()` lookups',
      '`Set` sorts all strings alphabetically by default',
      '`Set` allows duplicate values while `Array` does not',
      '`Set` has `.map()` and `.filter()` built directly on its prototype'
    ],
    correctAnswer: 0,
    explanation: 'A `Set` stores unique values (automatically ignoring duplicates) and provides $O(1)$ average-time `.has()`, `.add()`, and `.delete()` operations.',
    optionExplanations: [
      'Correct: `Set` enforces uniqueness and offers fast membership checks.',
      '`Set` preserves insertion order, not alphabetical order.',
      'It is the opposite: `Array` allows duplicates, `Set` does not.',
      '`Set` does not have `.map()` or `.filter()`; you convert it to an array first (e.g. `[...set]`).'
    ]
  },
  {
    id: 'JS-078',
    subject: 'JavaScript',
    topic: 'Spread and Rest',
    difficulty: 'Medium',
    type: 'Code Output',
    question: 'What happens to nested objects when cloning with the spread operator?',
    code: `const orig = { a: 1, nested: { b: 2 } };
const copy = { ...orig };
copy.nested.b = 99;
console.log(orig.nested.b);`,
    options: ['2', '99', 'undefined', 'TypeError'],
    correctAnswer: 1,
    explanation: 'Object spread (`{ ...orig }`) performs a **shallow** copy. Nested objects like `orig.nested` and `copy.nested` still share the same reference.',
    optionExplanations: [
      'A shallow copy does not clone nested objects.',
      'Correct: `orig.nested` and `copy.nested` point to the same object, so `orig.nested.b` becomes `99`.',
      'The property `b` still exists.',
      'Mutating nested properties is valid.'
    ]
  },
  {
    id: 'JS-079',
    subject: 'JavaScript',
    topic: 'Classes',
    difficulty: 'Medium',
    type: 'Code Output',
    question: 'What does `typeof Person` return in JavaScript?',
    code: `class Person {
  constructor(name) {
    this.name = name;
  }
}
console.log(typeof Person);`,
    options: ['"class"', '"object"', '"function"', '"undefined"'],
    correctAnswer: 2,
    explanation: 'ES6 classes are syntactic sugar over JavaScript\'s prototype-based constructor functions, so `typeof Person` is `"function"`.',
    optionExplanations: [
      '`typeof` never returns `"class"` in JavaScript.',
      'An instance (`new Person()`) has `typeof` `"object"`, but the class itself is a `"function"`.',
      'Correct: Under the hood, a `class` is a constructor function.',
      '`Person` is a defined class.'
    ]
  },
  {
    id: 'JS-080',
    subject: 'JavaScript',
    topic: 'Prototypes',
    difficulty: 'Medium',
    type: 'Scenario-based',
    question: 'Why is it better to define shared methods on `Constructor.prototype` rather than inside the constructor function?',
    options: [
      'Methods inside the constructor cannot access `this`',
      'Defining methods on the prototype shares one function across all instances, saving memory',
      'Prototype methods run faster because they skip the call stack',
      'Methods inside the constructor are automatically `static`'
    ],
    correctAnswer: 1,
    explanation: 'If you attach `this.sayHi = function() {}` inside a constructor, every `new` instance creates a separate function copy in memory. Putting it on `Prototype` shares a single function.',
    optionExplanations: [
      'Methods inside constructors can access `this`.',
      'Correct: All instances delegate to the same prototype method, avoiding duplicate function allocations.',
      'All function calls use the call stack.',
      'Methods on `this` are instance methods, not `static`.'
    ]
  },
  {
    id: 'JS-081',
    subject: 'JavaScript',
    topic: 'ES6+',
    difficulty: 'Medium',
    type: 'Code Output',
    question: 'What is the output of this `Map` usage?',
    code: `const m = new Map();
m.set("a", 1);
m.set("a", 2);
console.log(m.size, m.get("a"));`,
    options: ['2 1', '1 2', '2 2', '1 1'],
    correctAnswer: 1,
    explanation: 'Setting the same key `"a"` in a `Map` updates its value rather than adding a duplicate entry, so `size` is `1` and `get("a")` is `2`.',
    optionExplanations: [
      'Keys in a `Map` are unique; `"a"` is overwritten.',
      'Correct: `size` remains `1` and the value for `"a"` is updated to `2`.',
      '`size` is `1`, not `2`.',
      'The second `set("a", 2)` overwrote `1`.'
    ]
  },
  {
    id: 'JS-082',
    subject: 'JavaScript',
    topic: 'this Keyword',
    difficulty: 'Hard',
    type: 'Code Output',
    question: 'What does `obj.getValue()` print when defined as an arrow function inside an object literal?',
    code: `const obj = {
  value: 42,
  getValue: () => {
    return this.value;
  }
};
console.log(obj.getValue());`,
    options: ['42', 'undefined', 'null', 'TypeError'],
    correctAnswer: 1,
    explanation: 'Object literals `{}` do NOT create a new `this` scope. The arrow function `getValue` inherits `this` from the enclosing global/module scope, where `this.value` is `undefined`.',
    optionExplanations: [
      'A regular method `getValue() { return this.value; }` would return `42`, not an arrow function.',
      'Correct: Arrow functions do not bind `this` to `obj`; `this.value` in the outer scope is `undefined`.',
      '`this.value` is `undefined`, not `null`.',
      'Accessing `.value` on `window`/`globalThis` in non-strict script mode returns `undefined`.'
    ]
  },
  {
    id: 'JS-083',
    subject: 'JavaScript',
    topic: 'this Keyword',
    difficulty: 'Hard',
    type: 'Code Output',
    question: 'What is logged to the console when using `bind` twice?',
    code: `function show() {
  console.log(this.name);
}
const boundOnce = show.bind({ name: "First" });
const boundTwice = boundOnce.bind({ name: "Second" });
boundTwice();`,
    options: ['"Second"', '"First"', 'undefined', 'TypeError'],
    correctAnswer: 1,
    explanation: 'Once a function is bound with `.bind()`, its `this` value is permanently fixed and cannot be overridden by a subsequent `.bind()`, `.call()`, or `.apply()`.',
    optionExplanations: [
      'A second `.bind()` cannot rebind an already-bound function.',
      'Correct: The first `.bind({ name: "First" })` wins permanently.',
      '`this` is bound to `{ name: "First" }`.',
      'Calling `.bind()` on a bound function is valid; it just keeps the original `this`.'
    ]
  },
  {
    id: 'JS-084',
    subject: 'JavaScript',
    topic: 'Prototypes',
    difficulty: 'Hard',
    type: 'Tricky',
    question: 'What is the output of this prototype chain check?',
    code: `const parent = { greet: () => "Hello" };
const child = Object.create(parent);
console.log(child.greet(), Object.getPrototypeOf(child) === parent);`,
    options: [
      '"Hello" false',
      '"Hello" true',
      'undefined true',
      'TypeError'
    ],
    correctAnswer: 1,
    explanation: '`Object.create(parent)` creates a new empty object `child` whose `[[Prototype]]` is `parent`. Therefore `child.greet()` delegates to `parent.greet()`, and `Object.getPrototypeOf(child) === parent` is `true`.',
    optionExplanations: [
      '`Object.getPrototypeOf(child)` is strictly `parent`.',
      'Correct: `child` inherits `greet` from `parent` and its prototype is `parent`.',
      '`child.greet` is found on `parent`.',
      '`Object.create` is standard JavaScript.'
    ]
  },
  {
    id: 'JS-085',
    subject: 'JavaScript',
    topic: 'Classes',
    difficulty: 'Hard',
    type: 'Code Output',
    question: 'What happens when accessing a private class field `#balance` from outside the class?',
    code: `class Wallet {
  #balance = 100;
  getBalance() {
    return this.#balance;
  }
}
const w = new Wallet();
console.log(w.#balance);`,
    options: ['100', 'undefined', 'SyntaxError', 'null'],
    correctAnswer: 2,
    explanation: 'Private fields prefixed with `#` (ES2022) are strictly enforced by the parser. Referencing `w.#balance` outside the `Wallet` class body causes a `SyntaxError`.',
    optionExplanations: [
      'Only methods inside `Wallet` (like `getBalance()`) can read `#balance`.',
      'Unlike missing regular properties, `#balance` is a syntax-level private identifier.',
      'Correct: Accessing `#balance` outside the class throws a `SyntaxError`.',
      'It does not return `null`.'
    ]
  },
  {
    id: 'JS-086',
    subject: 'JavaScript',
    topic: 'Inheritance',
    difficulty: 'Hard',
    type: 'Code Output',
    question: 'What does this code print when a subclass overrides a method and calls `super`?',
    code: `class Base {
  greet() {
    return "Base";
  }
}
class Sub extends Base {
  greet() {
    return super.greet() + " -> Sub";
  }
}
console.log(new Sub().greet());`,
    options: ['"Sub"', '"Base"', '"Base -> Sub"', 'TypeError'],
    correctAnswer: 2,
    explanation: 'Inside an overridden method, `super.greet()` calls the parent class\'s `greet()` method (`"Base"`), which is then concatenated with `" -> Sub"`.',
    optionExplanations: [
      '`super.greet()` prepends `"Base"`.',
      '`Sub.prototype.greet` adds `" -> Sub"` to the result.',
      'Correct: `super.greet()` returns `"Base"`, producing `"Base -> Sub"`.',
      '`super.method()` is valid inside subclass methods.'
    ]
  },
  {
    id: 'JS-087',
    subject: 'JavaScript',
    topic: 'Destructuring',
    difficulty: 'Hard',
    type: 'Code Output',
    question: 'What is logged by this nested destructuring?',
    code: `const data = { user: { profile: { city: "Pune" } } };
const { user: { profile: { city } } } = data;
console.log(city);`,
    options: ['{ city: "Pune" }', '"Pune"', 'undefined', 'ReferenceError: user is not defined'],
    correctAnswer: 1,
    explanation: 'Nested destructuring extracts `city` (`"Pune"`). Note that `user` and `profile` here are only pattern keys, not declared variables—only `city` is bound.',
    optionExplanations: [
      'The innermost `{ city }` extracts the string `"Pune"`.',
      'Correct: `city` is assigned `"Pune"`.',
      '`data.user.profile.city` exists and is `"Pune"`.',
      '`city` is the variable being declared; `user` would only throw if you tried to log `user`.'
    ]
  },
  {
    id: 'JS-088',
    subject: 'JavaScript',
    topic: 'Spread and Rest',
    difficulty: 'Hard',
    type: 'Tricky',
    question: 'What is the output of spreading a string into an array?',
    code: `const chars = [..."hello"];
console.log(chars.length, chars[1]);`,
    options: ['1 "hello"', '5 "e"', '5 "h"', 'TypeError'],
    correctAnswer: 1,
    explanation: 'Strings are iterable in JavaScript, so `[..."hello"]` spreads it into individual characters: `["h", "e", "l", "l", "o"]`. Its length is `5` and index `1` is `"e"`.',
    optionExplanations: [
      'Spread iterates over each character of the string.',
      'Correct: `chars` has 5 elements and `chars[1]` is `"e"`.',
      'Index `1` is `"e"`, while index `0` is `"h"`.',
      'Strings implement the iterable protocol, so spreading them is valid.'
    ]
  },
  {
    id: 'JS-089',
    subject: 'JavaScript',
    topic: 'ES6+',
    difficulty: 'Hard',
    type: 'Code Output',
    question: 'What does this generator function output?',
    code: `function* gen() {
  yield 1;
  yield 2;
  return 3;
}
const g = gen();
console.log(g.next().value, g.next().value, g.next().value);`,
    options: ['1 2 undefined', '1 2 3', '3 3 3', '1 undefined undefined'],
    correctAnswer: 1,
    explanation: 'Each `.next()` resumes the generator until the next `yield` or `return`. The first two calls return `{ value: 1, done: false }` and `{ value: 2, done: false }`, and the third returns `{ value: 3, done: true }`.',
    optionExplanations: [
      '`return 3` sets `value: 3` on the final `.next()` call (though `for...of` ignores `return` values).',
      'Correct: `.next().value` yields `1`, `2`, and then `3`.',
      'Generators pause at each `yield`.',
      'The second `yield 2` produces `2`.'
    ]
  },
  {
    id: 'JS-090',
    subject: 'JavaScript',
    topic: 'this Keyword',
    difficulty: 'Hard',
    type: 'Code Output',
    question: 'What does `new` do to `this` inside a constructor function, even if `.bind()` was used?',
    code: `function Person(name) {
  this.name = name;
}
const BoundPerson = Person.bind({ name: "Ignored" });
const p = new BoundPerson("Riya");
console.log(p.name);`,
    options: ['"Ignored"', '"Riya"', 'undefined', 'TypeError'],
    correctAnswer: 1,
    explanation: 'The `new` operator has higher precedence than `.bind()`. When a bound function is invoked with `new`, `this` is bound to the newly created object, not the object passed to `.bind()`.',
    optionExplanations: [
      '`new` overrides the `this` argument passed to `.bind()`.',
      'Correct: `new BoundPerson("Riya")` creates a fresh object and sets `this.name = "Riya"`.',
      '`this.name` is set inside `Person`.',
      'Bound functions can be constructed with `new`.'
    ]
  }
];
