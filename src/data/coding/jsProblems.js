export const jsProblems = [
  {
    id: "JS-CODE-01",
    title: "Reverse a String",
    difficulty: "Beginner",
    functionName: "reverseString",
    description:
      "Write a function that takes a string and returns a new string with its characters in reverse order.",
    examples: [
      {
        input: 'str = "hello"',
        output: '"olleh"',
        explanation: 'Reversing the characters of "hello" gives "olleh".',
      },
      {
        input: 'str = "JavaScript"',
        output: '"tpircSavaJ"',
        explanation: "Every character is placed from last to first.",
      },
    ],
    constraints: [
      "0 <= str.length <= 1000",
      "str contains standard ASCII characters.",
    ],
    starterCode: `function reverseString(str) {\n  // Write your code here\n}`,
    testCases: [
      { input: ["hello"], expected: "olleh" },
      { input: ["JavaScript"], expected: "tpircSavaJ" },
      { input: [""], expected: "" },
      { input: ["a"], expected: "a" },
    ],
    hint: "You can loop from the last character to the first, or split the string into an array, reverse it, and join it back.",
    solution: `function reverseString(str) {\n  let result = "";\n  for (let i = str.length - 1; i >= 0; i--) {\n    result += str[i];\n  }\n  return result;\n}`,
    solutionExplanation:
      "1. Start with an empty string called result.\n2. Loop from the last index (str.length - 1) down to 0.\n3. Add each character to result.\n4. Return result.",
  },
  {
    id: "JS-CODE-02",
    title: "Find the Largest Number",
    difficulty: "Beginner",
    functionName: "findLargest",
    description:
      "Write a function that takes an array of numbers and returns the largest number in the array.",
    examples: [
      {
        input: "nums = [3, 9, 2, 15, 6]",
        output: "15",
        explanation: "15 is greater than all other numbers in the array.",
      },
      {
        input: "nums = [-10, -3, -25]",
        output: "-3",
        explanation: "Among negative numbers, -3 is the largest.",
      },
    ],
    constraints: [
      "1 <= nums.length <= 1000",
      "Each element is a valid finite number.",
    ],
    starterCode: `function findLargest(nums) {\n  // Write your code here\n}`,
    testCases: [
      { input: [[3, 9, 2, 15, 6]], expected: 15 },
      { input: [[-10, -3, -25]], expected: -3 },
      { input: [[42]], expected: 42 },
      { input: [[0, 0, 1, 0]], expected: 1 },
    ],
    hint: "Assume the first element is the largest, then compare it with every other element in a loop.",
    solution: `function findLargest(nums) {\n  let max = nums[0];\n  for (let i = 1; i < nums.length; i++) {\n    if (nums[i] > max) {\n      max = nums[i];\n    }\n  }\n  return max;\n}`,
    solutionExplanation:
      "1. Initialize max with the first item nums[0].\n2. Loop from index 1 to the end of the array.\n3. Whenever nums[i] is greater than max, update max.\n4. Return max.",
  },
  {
    id: "JS-CODE-03",
    title: "Check Palindrome",
    difficulty: "Beginner",
    functionName: "isPalindrome",
    description:
      "Write a function that checks whether a given string is a palindrome. Ignore uppercase/lowercase differences and ignore non-alphanumeric characters (like spaces and punctuation).",
    examples: [
      {
        input: 'str = "A man, a plan, a canal: Panama"',
        output: "true",
        explanation:
          'After removing non-alphanumeric characters and lowercasing, it becomes "amanaplanacanalpanama", which reads the same forwards and backwards.',
      },
      {
        input: 'str = "hello"',
        output: "false",
        explanation: '"hello" reversed is "olleh", which is not the same.',
      },
    ],
    constraints: ["0 <= str.length <= 1000"],
    starterCode: `function isPalindrome(str) {\n  // Write your code here\n}`,
    testCases: [
      { input: ["A man, a plan, a canal: Panama"], expected: true },
      { input: ["racecar"], expected: true },
      { input: ["hello"], expected: false },
      { input: [""], expected: true },
    ],
    hint: "Clean the string first using lowercase and a regex like /[^a-z0-9]/g, then compare characters from both ends.",
    solution: `function isPalindrome(str) {\n  const cleaned = str.toLowerCase().replace(/[^a-z0-9]/g, "");\n  let left = 0;\n  let right = cleaned.length - 1;\n  while (left < right) {\n    if (cleaned[left] !== cleaned[right]) {\n      return false;\n    }\n    left++;\n    right--;\n  }\n  return true;\n}`,
    solutionExplanation:
      "1. Convert the string to lowercase and strip non-alphanumeric characters.\n2. Use two pointers: left at the start and right at the end.\n3. Compare characters while moving inward. If any pair differs, return false.\n4. If all pairs match, return true.",
  },
  {
    id: "JS-CODE-04",
    title: "Count Vowels",
    difficulty: "Beginner",
    functionName: "countVowels",
    description:
      "Write a function that counts the number of vowels (a, e, i, o, u) in a given string. Both uppercase and lowercase vowels should be counted.",
    examples: [
      {
        input: 'str = "Hello World"',
        output: "3",
        explanation: "The vowels are 'e', 'o', and 'o'.",
      },
      {
        input: 'str = "AEIOU"',
        output: "5",
        explanation: "All 5 characters are vowels.",
      },
    ],
    constraints: ["0 <= str.length <= 1000"],
    starterCode: `function countVowels(str) {\n  // Write your code here\n}`,
    testCases: [
      { input: ["Hello World"], expected: 3 },
      { input: ["AEIOU"], expected: 5 },
      { input: ["rhythm"], expected: 0 },
      { input: ["JavaScript"], expected: 3 },
    ],
    hint: 'Store "aeiou" in a string or Set, lowercase each character, and increment a counter when a match is found.',
    solution: `function countVowels(str) {\n  const vowels = new Set(["a", "e", "i", "o", "u"]);\n  let count = 0;\n  for (const ch of str.toLowerCase()) {\n    if (vowels.has(ch)) {\n      count++;\n    }\n  }\n  return count;\n}`,
    solutionExplanation:
      "1. Create a Set containing the 5 lowercase vowels.\n2. Loop through every character of str.toLowerCase().\n3. If the character is in the Set, increment count.\n4. Return count.",
  },
  {
    id: "JS-CODE-05",
    title: "Remove Duplicates",
    difficulty: "Beginner",
    functionName: "removeDuplicates",
    description:
      "Write a function that removes duplicate values from an array and returns a new array keeping the original order of first appearances.",
    examples: [
      {
        input: "arr = [1, 2, 2, 3, 4, 3, 5]",
        output: "[1, 2, 3, 4, 5]",
        explanation: "Duplicate 2 and 3 are removed while keeping first occurrences.",
      },
      {
        input: 'arr = ["a", "b", "a", "c"]',
        output: '["a", "b", "c"]',
        explanation: 'The second "a" is removed.',
      },
    ],
    constraints: [
      "0 <= arr.length <= 1000",
      "Elements are primitive values (numbers or strings).",
    ],
    starterCode: `function removeDuplicates(arr) {\n  // Write your code here\n}`,
    testCases: [
      { input: [[1, 2, 2, 3, 4, 3, 5]], expected: [1, 2, 3, 4, 5] },
      { input: [["a", "b", "a", "c"]], expected: ["a", "b", "c"] },
      { input: [[]], expected: [] },
      { input: [[7, 7, 7]], expected: [7] },
    ],
    hint: "Use a Set to track values you have already seen, or convert the array to a Set and back to an array.",
    solution: `function removeDuplicates(arr) {\n  const seen = new Set();\n  const result = [];\n  for (const item of arr) {\n    if (!seen.has(item)) {\n      seen.add(item);\n      result.push(item);\n    }\n  }\n  return result;\n}`,
    solutionExplanation:
      "1. Create a Set called seen and an empty result array.\n2. Loop through arr. If an item is not in seen, add it to seen and push it to result.\n3. Return result.",
  },
  {
    id: "JS-CODE-06",
    title: "Find the Sum of an Array",
    difficulty: "Beginner",
    functionName: "sumArray",
    description:
      "Write a function that takes an array of numbers and returns the sum of all its elements. Return 0 if the array is empty.",
    examples: [
      {
        input: "nums = [1, 2, 3, 4]",
        output: "10",
        explanation: "1 + 2 + 3 + 4 = 10.",
      },
      {
        input: "nums = [-5, 10, -2]",
        output: "3",
        explanation: "-5 + 10 + (-2) = 3.",
      },
    ],
    constraints: ["0 <= nums.length <= 1000"],
    starterCode: `function sumArray(nums) {\n  // Write your code here\n}`,
    testCases: [
      { input: [[1, 2, 3, 4]], expected: 10 },
      { input: [[-5, 10, -2]], expected: 3 },
      { input: [[]], expected: 0 },
      { input: [[100]], expected: 100 },
    ],
    hint: "Initialize a total variable to 0 and add each number in the array to it.",
    solution: `function sumArray(nums) {\n  let total = 0;\n  for (const num of nums) {\n    total += num;\n  }\n  return total;\n}`,
    solutionExplanation:
      "1. Start with total = 0.\n2. Iterate over each number in nums and add it to total.\n3. Return total.",
  },
  {
    id: "JS-CODE-07",
    title: "Find Even and Odd Numbers",
    difficulty: "Beginner",
    functionName: "separateEvenOdd",
    description:
      "Write a function that separates an array of integers into even and odd numbers, returning an object { even: [...], odd: [...] } while preserving the original order.",
    examples: [
      {
        input: "nums = [1, 2, 3, 4, 5, 6]",
        output: "{ even: [2, 4, 6], odd: [1, 3, 5] }",
        explanation: "2, 4, 6 are divisible by 2; 1, 3, 5 are not.",
      },
      {
        input: "nums = [0, -3, 8]",
        output: "{ even: [0, 8], odd: [-3] }",
        explanation: "0 and 8 are even, -3 is odd.",
      },
    ],
    constraints: ["0 <= nums.length <= 1000", "All elements are integers."],
    starterCode: `function separateEvenOdd(nums) {\n  // Write your code here\n}`,
    testCases: [
      {
        input: [[1, 2, 3, 4, 5, 6]],
        expected: { even: [2, 4, 6], odd: [1, 3, 5] },
      },
      { input: [[0, -3, 8]], expected: { even: [0, 8], odd: [-3] } },
      { input: [[]], expected: { even: [], odd: [] } },
    ],
    hint: "Use the modulo operator (num % 2 === 0) to check if a number is even.",
    solution: `function separateEvenOdd(nums) {\n  const even = [];\n  const odd = [];\n  for (const num of nums) {\n    if (num % 2 === 0) {\n      even.push(num);\n    } else {\n      odd.push(num);\n    }\n  }\n  return { even, odd };\n}`,
    solutionExplanation:
      "1. Create two empty arrays: even and odd.\n2. Loop through nums. If num % 2 === 0, push to even; otherwise push to odd.\n3. Return { even, odd }.",
  },
  {
    id: "JS-CODE-08",
    title: "Find Factorial",
    difficulty: "Beginner",
    functionName: "factorial",
    description:
      "Write a function that calculates the factorial of a non-negative integer n. The factorial of n (written n!) is the product of all positive integers from 1 to n, and 0! is 1.",
    examples: [
      {
        input: "n = 5",
        output: "120",
        explanation: "5! = 5 * 4 * 3 * 2 * 1 = 120.",
      },
      {
        input: "n = 0",
        output: "1",
        explanation: "By definition, 0! = 1.",
      },
    ],
    constraints: ["0 <= n <= 15"],
    starterCode: `function factorial(n) {\n  // Write your code here\n}`,
    testCases: [
      { input: [5], expected: 120 },
      { input: [0], expected: 1 },
      { input: [1], expected: 1 },
      { input: [6], expected: 720 },
    ],
    hint: "Start with result = 1 and multiply it by every integer from 2 up to n.",
    solution: `function factorial(n) {\n  let result = 1;\n  for (let i = 2; i <= n; i++) {\n    result *= i;\n  }\n  return result;\n}`,
    solutionExplanation:
      "1. Initialize result = 1 (which already handles n = 0 and n = 1).\n2. Loop i from 2 to n and multiply result by i.\n3. Return result.",
  },
  {
    id: "JS-CODE-09",
    title: "Fibonacci Sequence",
    difficulty: "Beginner",
    functionName: "fibonacci",
    description:
      "Write a function that returns an array containing the first n numbers of the Fibonacci sequence, starting with 0 and 1. Each next number is the sum of the previous two.",
    examples: [
      {
        input: "n = 6",
        output: "[0, 1, 1, 2, 3, 5]",
        explanation: "Starts with 0, 1, then 0+1=1, 1+1=2, 1+2=3, 2+3=5.",
      },
      {
        input: "n = 1",
        output: "[0]",
        explanation: "The first 1 Fibonacci number is just [0].",
      },
    ],
    constraints: ["0 <= n <= 40"],
    starterCode: `function fibonacci(n) {\n  // Write your code here\n}`,
    testCases: [
      { input: [6], expected: [0, 1, 1, 2, 3, 5] },
      { input: [1], expected: [0] },
      { input: [0], expected: [] },
      { input: [2], expected: [0, 1] },
    ],
    hint: "Handle n <= 0 and n === 1 first, then start with [0, 1] and push the sum of the last two elements until length is n.",
    solution: `function fibonacci(n) {\n  if (n <= 0) return [];\n  if (n === 1) return [0];\n  const seq = [0, 1];\n  for (let i = 2; i < n; i++) {\n    seq.push(seq[i - 1] + seq[i - 2]);\n  }\n  return seq;\n}`,
    solutionExplanation:
      "1. Return [] for n <= 0 and [0] for n === 1.\n2. Initialize seq = [0, 1].\n3. Loop from i = 2 to n - 1, pushing seq[i - 1] + seq[i - 2].\n4. Return seq.",
  },
  {
    id: "JS-CODE-10",
    title: "Character Frequency",
    difficulty: "Beginner",
    functionName: "charFrequency",
    description:
      "Write a function that counts how many times each character appears in a string and returns an object mapping each character to its count.",
    examples: [
      {
        input: 'str = "banana"',
        output: '{ b: 1, a: 3, n: 2 }',
        explanation: "'b' appears once, 'a' appears 3 times, and 'n' appears 2 times.",
      },
      {
        input: 'str = "aab"',
        output: "{ a: 2, b: 1 }",
        explanation: "'a' appears 2 times and 'b' appears 1 time.",
      },
    ],
    constraints: ["0 <= str.length <= 1000"],
    starterCode: `function charFrequency(str) {\n  // Write your code here\n}`,
    testCases: [
      { input: ["banana"], expected: { b: 1, a: 3, n: 2 } },
      { input: ["aab"], expected: { a: 2, b: 1 } },
      { input: [""], expected: {} },
    ],
    hint: "Create an empty object. For each character, set freq[ch] = (freq[ch] || 0) + 1.",
    solution: `function charFrequency(str) {\n  const freq = {};\n  for (const ch of str) {\n    freq[ch] = (freq[ch] || 0) + 1;\n  }\n  return freq;\n}`,
    solutionExplanation:
      "1. Create an empty object freq.\n2. Loop over each character ch in str.\n3. Increase its count in freq (starting from 0 if not seen yet).\n4. Return freq.",
  },
  {
    id: "JS-CODE-11",
    title: "Flatten an Array",
    difficulty: "Intermediate",
    functionName: "flattenArray",
    description:
      "Write a function that takes a nested array of any depth and returns a single flat array containing all elements in order (do not use Array.prototype.flat).",
    examples: [
      {
        input: "arr = [1, [2, [3, 4], 5], 6]",
        output: "[1, 2, 3, 4, 5, 6]",
        explanation: "All nested arrays are flattened into one level.",
      },
      {
        input: "arr = [[1], [], [2, [3]]]",
        output: "[1, 2, 3]",
        explanation: "Empty nested arrays contribute no elements.",
      },
    ],
    constraints: ["Nested depth can be up to 100."],
    starterCode: `function flattenArray(arr) {\n  // Write your code here\n}`,
    testCases: [
      { input: [[1, [2, [3, 4], 5], 6]], expected: [1, 2, 3, 4, 5, 6] },
      { input: [[[1], [], [2, [3]]]], expected: [1, 2, 3] },
      { input: [[]], expected: [] },
    ],
    hint: "Use recursion: if an element is an array (Array.isArray), flatten it and append its items; otherwise push the element.",
    solution: `function flattenArray(arr) {\n  const result = [];\n  for (const item of arr) {\n    if (Array.isArray(item)) {\n      result.push(...flattenArray(item));\n    } else {\n      result.push(item);\n    }\n  }\n  return result;\n}`,
    solutionExplanation:
      "1. Create a result array.\n2. Loop through each item of arr.\n3. If item is an array, recursively call flattenArray(item) and spread its values into result.\n4. Otherwise push item directly. Return result.",
  },
  {
    id: "JS-CODE-12",
    title: "Deep Clone an Object",
    difficulty: "Intermediate",
    functionName: "deepClone",
    description:
      "Write a function that creates a deep copy of a JSON-compatible value (objects, arrays, and primitives) without using JSON.parse(JSON.stringify(...)). Modifying nested properties of the copy must not affect the original.",
    examples: [
      {
        input: 'obj = { a: 1, b: { c: 2, d: [3, 4] } }',
        output: "{ a: 1, b: { c: 2, d: [3, 4] } }",
        explanation: "All nested objects and arrays are copied recursively.",
      },
      {
        input: "obj = [1, { x: 10 }]",
        output: "[1, { x: 10 }]",
        explanation: "Works for arrays containing objects as well.",
      },
    ],
    constraints: [
      "Input consists of plain objects, arrays, numbers, strings, booleans, or null.",
    ],
    starterCode: `function deepClone(obj) {\n  // Write your code here\n}`,
    testCases: [
      {
        input: [{ a: 1, b: { c: 2, d: [3, 4] } }],
        expected: { a: 1, b: { c: 2, d: [3, 4] } },
      },
      { input: [[1, { x: 10 }]], expected: [1, { x: 10 }] },
      { input: [null], expected: null },
      { input: [42], expected: 42 },
    ],
    hint: "Return primitives (and null) directly. For arrays, map each item through deepClone. For objects, create a new object and recursively deepClone each property.",
    solution: `function deepClone(obj) {\n  if (obj === null || typeof obj !== "object") {\n    return obj;\n  }\n  if (Array.isArray(obj)) {\n    return obj.map((item) => deepClone(item));\n  }\n  const copy = {};\n  for (const key of Object.keys(obj)) {\n    copy[key] = deepClone(obj[key]);\n  }\n  return copy;\n}`,
    solutionExplanation:
      "1. If obj is null or not an object, return it directly.\n2. If obj is an array, return a new array with each item deep-cloned.\n3. Otherwise create a new empty object and recursively deep-clone every own key.",
  },
  {
    id: "JS-CODE-13",
    title: "Implement Custom Map",
    difficulty: "Intermediate",
    functionName: "customMap",
    description:
      'Implement a custom `myMap(arr, callback)` helper (without using Array.prototype.map) and use it inside `customMap(arr, operation)` to transform each element. Supported operations: "double" (x * 2), "square" (x * x), "negate" (-x), and "stringify" (String(x)).',
    examples: [
      {
        input: 'arr = [1, 2, 3], operation = "double"',
        output: "[2, 4, 6]",
        explanation: "Each element is doubled using the custom map helper.",
      },
      {
        input: 'arr = [2, 3, 4], operation = "square"',
        output: "[4, 9, 16]",
        explanation: "Each element is squared.",
      },
    ],
    constraints: [
      "Do not use Array.prototype.map.",
      'operation is one of "double", "square", "negate", "stringify".',
    ],
    starterCode: `function customMap(arr, operation) {\n  // Define myMap(list, callback) and apply the selected operation\n}`,
    testCases: [
      { input: [[1, 2, 3], "double"], expected: [2, 4, 6] },
      { input: [[2, 3, 4], "square"], expected: [4, 9, 16] },
      { input: [[1, -2, 3], "negate"], expected: [-1, 2, -3] },
      { input: [[1, 2], "stringify"], expected: ["1", "2"] },
    ],
    hint: "Write myMap(list, fn) that loops with an index, calls fn(list[i], i, list), and pushes the result into a new array.",
    solution: `function customMap(arr, operation) {\n  function myMap(list, callback) {\n    const result = [];\n    for (let i = 0; i < list.length; i++) {\n      result.push(callback(list[i], i, list));\n    }\n    return result;\n  }\n  const ops = {\n    double: (x) => x * 2,\n    square: (x) => x * x,\n    negate: (x) => -x,\n    stringify: (x) => String(x),\n  };\n  return myMap(arr, ops[operation]);\n}`,
    solutionExplanation:
      "1. Define myMap(list, callback) that creates a new array and pushes callback(list[i], i, list) for each element.\n2. Map each operation string to its callback function.\n3. Return myMap(arr, ops[operation]).",
  },
  {
    id: "JS-CODE-14",
    title: "Implement Custom Filter",
    difficulty: "Intermediate",
    functionName: "customFilter",
    description:
      'Implement a custom `myFilter(arr, callback)` helper (without using Array.prototype.filter) and use it inside `customFilter(arr, rule)` to filter elements. Supported rules: "even", "odd", "positive" (> 0), and "truthy" (Boolean(x)).',
    examples: [
      {
        input: 'arr = [1, 2, 3, 4], rule = "even"',
        output: "[2, 4]",
        explanation: "Only even numbers pass the filter.",
      },
      {
        input: 'arr = [-2, 0, 5, 8], rule = "positive"',
        output: "[5, 8]",
        explanation: "Only numbers greater than 0 are kept.",
      },
    ],
    constraints: [
      "Do not use Array.prototype.filter.",
      'rule is one of "even", "odd", "positive", "truthy".',
    ],
    starterCode: `function customFilter(arr, rule) {\n  // Define myFilter(list, callback) and apply the selected rule\n}`,
    testCases: [
      { input: [[1, 2, 3, 4], "even"], expected: [2, 4] },
      { input: [[1, 2, 3, 4], "odd"], expected: [1, 3] },
      { input: [[-2, 0, 5, 8], "positive"], expected: [5, 8] },
      { input: [[0, 1, "", "hi", null, true], "truthy"], expected: [1, "hi", true] },
    ],
    hint: "In myFilter(list, fn), loop through list and push list[i] to result only when fn(list[i], i, list) is truthy.",
    solution: `function customFilter(arr, rule) {\n  function myFilter(list, callback) {\n    const result = [];\n    for (let i = 0; i < list.length; i++) {\n      if (callback(list[i], i, list)) {\n        result.push(list[i]);\n      }\n    }\n    return result;\n  }\n  const rules = {\n    even: (x) => x % 2 === 0,\n    odd: (x) => x % 2 !== 0,\n    positive: (x) => x > 0,\n    truthy: (x) => Boolean(x),\n  };\n  return myFilter(arr, rules[rule]);\n}`,
    solutionExplanation:
      "1. Define myFilter(list, callback) that checks callback(list[i], i, list) and pushes matching items to a new array.\n2. Map each rule name to its predicate function.\n3. Return myFilter(arr, rules[rule]).",
  },
  {
    id: "JS-CODE-15",
    title: "Implement Custom Reduce",
    difficulty: "Intermediate",
    functionName: "customReduce",
    description:
      'Implement a custom `myReduce(arr, callback, initialValue)` helper (without using Array.prototype.reduce) and use it inside `customReduce(arr, operation, initialValue)`. Supported operations: "sum" (acc + x), "product" (acc * x), and "max" (Math.max(acc, x)).',
    examples: [
      {
        input: 'arr = [1, 2, 3, 4], operation = "sum", initialValue = 0',
        output: "10",
        explanation: "0 + 1 + 2 + 3 + 4 = 10.",
      },
      {
        input: 'arr = [2, 3, 4], operation = "product", initialValue = 1',
        output: "24",
        explanation: "1 * 2 * 3 * 4 = 24.",
      },
    ],
    constraints: [
      "Do not use Array.prototype.reduce.",
      'operation is one of "sum", "product", "max".',
    ],
    starterCode: `function customReduce(arr, operation, initialValue) {\n  // Define myReduce(list, callback, initialValue) and run the operation\n}`,
    testCases: [
      { input: [[1, 2, 3, 4], "sum", 0], expected: 10 },
      { input: [[2, 3, 4], "product", 1], expected: 24 },
      { input: [[5, 12, 3, 9], "max", 0], expected: 12 },
      { input: [[], "sum", 10], expected: 10 },
    ],
    hint: "Start with acc = initialValue, then for each element update acc = callback(acc, list[i], i, list).",
    solution: `function customReduce(arr, operation, initialValue) {\n  function myReduce(list, callback, init) {\n    let acc = init;\n    for (let i = 0; i < list.length; i++) {\n      acc = callback(acc, list[i], i, list);\n    }\n    return acc;\n  }\n  const ops = {\n    sum: (acc, x) => acc + x,\n    product: (acc, x) => acc * x,\n    max: (acc, x) => (x > acc ? x : acc),\n  };\n  return myReduce(arr, ops[operation], initialValue);\n}`,
    solutionExplanation:
      "1. Define myReduce(list, callback, init) that initializes acc = init and updates acc on every element.\n2. Map each operation name to its reducer function.\n3. Return myReduce(arr, ops[operation], initialValue).",
  },
  {
    id: "JS-CODE-16",
    title: "Debounce",
    difficulty: "Intermediate",
    functionName: "simulateDebounce",
    description:
      "Debounce delays a function call until `delay` milliseconds have passed without another call. Given `calls` (an array of `{ time, value }` sorted by `time`) and `delay`, return an array of `{ time, value }` for the calls that actually execute, where each executed call's `time` is `call.time + delay`.",
    examples: [
      {
        input:
          'calls = [{ time: 0, value: "a" }, { time: 50, value: "ab" }, { time: 200, value: "abc" }], delay = 100',
        output: '[{ time: 150, value: "ab" }, { time: 300, value: "abc" }]',
        explanation:
          'The call at 0 is cancelled by the call at 50 (< 100ms). The call at 50 runs at 50 + 100 = 150. The call at 200 runs at 200 + 100 = 300.',
      },
    ],
    constraints: [
      "calls is sorted in strictly increasing order of time.",
      "delay > 0",
    ],
    starterCode: `function simulateDebounce(calls, delay) {\n  // Write your code here\n}`,
    testCases: [
      {
        input: [
          [
            { time: 0, value: "a" },
            { time: 50, value: "ab" },
            { time: 200, value: "abc" },
          ],
          100,
        ],
        expected: [
          { time: 150, value: "ab" },
          { time: 300, value: "abc" },
        ],
      },
      {
        input: [
          [
            { time: 10, value: "x" },
            { time: 20, value: "y" },
            { time: 30, value: "z" },
          ],
          50,
        ],
        expected: [{ time: 80, value: "z" }],
      },
      { input: [[], 100], expected: [] },
    ],
    hint: "A call executes if it is the last call OR if the next call's time minus this call's time is at least delay.",
    solution: `function simulateDebounce(calls, delay) {\n  const executed = [];\n  for (let i = 0; i < calls.length; i++) {\n    const isLast = i === calls.length - 1;\n    if (isLast || calls[i + 1].time - calls[i].time >= delay) {\n      executed.push({ time: calls[i].time + delay, value: calls[i].value });\n    }\n  }\n  return executed;\n}`,
    solutionExplanation:
      "1. Loop through each call in calls.\n2. If it is the last call, or the gap before the next call is >= delay, the timer would finish.\n3. Record { time: call.time + delay, value: call.value }.",
  },
  {
    id: "JS-CODE-17",
    title: "Throttle",
    difficulty: "Intermediate",
    functionName: "simulateThrottle",
    description:
      "Leading-edge throttle allows a function to run at most once every `interval` milliseconds. Given `calls` (`[{ time, value }]` sorted by `time`) and `interval`, return the array of `{ time, value }` calls that execute. The first call always executes, and any later call executes only if `call.time - lastExecutedTime >= interval`.",
    examples: [
      {
        input:
          'calls = [{ time: 0, value: "a" }, { time: 40, value: "b" }, { time: 100, value: "c" }], interval = 100',
        output: '[{ time: 0, value: "a" }, { time: 100, value: "c" }]',
        explanation:
          "Call at 0 runs immediately. Call at 40 is ignored because 40 - 0 < 100. Call at 100 runs because 100 - 0 >= 100.",
      },
    ],
    constraints: [
      "calls is sorted in non-decreasing order of time.",
      "interval > 0",
    ],
    starterCode: `function simulateThrottle(calls, interval) {\n  // Write your code here\n}`,
    testCases: [
      {
        input: [
          [
            { time: 0, value: "a" },
            { time: 40, value: "b" },
            { time: 100, value: "c" },
          ],
          100,
        ],
        expected: [
          { time: 0, value: "a" },
          { time: 100, value: "c" },
        ],
      },
      {
        input: [
          [
            { time: 10, value: "p" },
            { time: 30, value: "q" },
            { time: 50, value: "r" },
          ],
          100,
        ],
        expected: [{ time: 10, value: "p" }],
      },
      { input: [[], 50], expected: [] },
    ],
    hint: "Track lastTime = -Infinity. Whenever call.time - lastTime >= interval, record the call and update lastTime = call.time.",
    solution: `function simulateThrottle(calls, interval) {\n  const executed = [];\n  let lastTime = -Infinity;\n  for (const call of calls) {\n    if (call.time - lastTime >= interval) {\n      executed.push({ time: call.time, value: call.value });\n      lastTime = call.time;\n    }\n  }\n  return executed;\n}`,
    solutionExplanation:
      "1. Initialize lastTime to -Infinity so the first call always passes.\n2. For each call, check if call.time - lastTime >= interval.\n3. If true, push it to executed and update lastTime.",
  },
  {
    id: "JS-CODE-18",
    title: "Group Array Objects",
    difficulty: "Intermediate",
    functionName: "groupBy",
    description:
      "Write a function that groups an array of objects by a given property name `key`, returning an object where each key is a property value and its value is an array of matching objects.",
    examples: [
      {
        input:
          'items = [{ name: "Alice", role: "dev" }, { name: "Bob", role: "pm" }, { name: "Cara", role: "dev" }], key = "role"',
        output:
          '{ dev: [{ name: "Alice", role: "dev" }, { name: "Cara", role: "dev" }], pm: [{ name: "Bob", role: "pm" }] }',
        explanation: "Objects are grouped into arrays under their role value.",
      },
    ],
    constraints: ["0 <= items.length <= 1000"],
    starterCode: `function groupBy(items, key) {\n  // Write your code here\n}`,
    testCases: [
      {
        input: [
          [
            { name: "Alice", role: "dev" },
            { name: "Bob", role: "pm" },
            { name: "Cara", role: "dev" },
          ],
          "role",
        ],
        expected: {
          dev: [
            { name: "Alice", role: "dev" },
            { name: "Cara", role: "dev" },
          ],
          pm: [{ name: "Bob", role: "pm" }],
        },
      },
      {
        input: [[{ id: 1, grade: "A" }, { id: 2, grade: "A" }], "grade"],
        expected: {
          A: [
            { id: 1, grade: "A" },
            { id: 2, grade: "A" },
          ],
        },
      },
      { input: [[], "role"], expected: {} },
    ],
    hint: "Create an empty object. For each item, read groupKey = item[key], initialize groups[groupKey] = [] if missing, and push item.",
    solution: `function groupBy(items, key) {\n  const groups = {};\n  for (const item of items) {\n    const groupKey = item[key];\n    if (!groups[groupKey]) {\n      groups[groupKey] = [];\n    }\n    groups[groupKey].push(item);\n  }\n  return groups;\n}`,
    solutionExplanation:
      "1. Initialize an empty object groups.\n2. For each item, extract groupKey = item[key].\n3. Create an array at groups[groupKey] if it does not exist, then push item.\n4. Return groups.",
  },
  {
    id: "JS-CODE-19",
    title: "Sort Objects",
    difficulty: "Intermediate",
    functionName: "sortByProperty",
    description:
      'Write a function that returns a new sorted array of objects based on a property `key` and `order` ("asc" or "desc"). Do not mutate the input array. Values for `key` can be numbers or strings.',
    examples: [
      {
        input:
          'items = [{ name: "Bob", age: 25 }, { name: "Alice", age: 20 }], key = "age", order = "asc"',
        output: '[{ name: "Alice", age: 20 }, { name: "Bob", age: 25 }]',
        explanation: "Sorted by age from smallest to largest.",
      },
      {
        input:
          'items = [{ name: "Alice" }, { name: "Bob" }], key = "name", order = "desc"',
        output: '[{ name: "Bob" }, { name: "Alice" }]',
        explanation: 'Sorted alphabetically in reverse ("Bob" before "Alice").',
      },
    ],
    constraints: ['order is either "asc" or "desc".'],
    starterCode: `function sortByProperty(items, key, order) {\n  // Write your code here\n}`,
    testCases: [
      {
        input: [
          [
            { name: "Bob", age: 25 },
            { name: "Alice", age: 20 },
          ],
          "age",
          "asc",
        ],
        expected: [
          { name: "Alice", age: 20 },
          { name: "Bob", age: 25 },
        ],
      },
      {
        input: [[{ name: "Alice" }, { name: "Bob" }], "name", "desc"],
        expected: [{ name: "Bob" }, { name: "Alice" }],
      },
      { input: [[], "age", "asc"], expected: [] },
    ],
    hint: "Copy the array with [...items] first, then use .sort((a, b) => ...) comparing a[key] and b[key].",
    solution: `function sortByProperty(items, key, order) {\n  const dir = order === "desc" ? -1 : 1;\n  return [...items].sort((a, b) => {\n    if (a[key] < b[key]) return -1 * dir;\n    if (a[key] > b[key]) return 1 * dir;\n    return 0;\n  });\n}`,
    solutionExplanation:
      "1. Set dir to -1 for descending or 1 for ascending.\n2. Copy items using [...items] so the original array is unchanged.\n3. Compare a[key] and b[key] and multiply the comparison result by dir.",
  },
  {
    id: "JS-CODE-20",
    title: "Find Missing Numbers",
    difficulty: "Intermediate",
    functionName: "findMissingNumbers",
    description:
      "Given an array `nums` of integers where each integer is between 1 and `n` (inclusive), return a sorted array of all integers from 1 to `n` that do not appear in `nums`.",
    examples: [
      {
        input: "nums = [4, 3, 2, 7, 8, 2, 3, 1], n = 8",
        output: "[5, 6]",
        explanation: "Numbers 5 and 6 are missing from the range 1..8.",
      },
      {
        input: "nums = [1, 2, 3], n = 3",
        output: "[]",
        explanation: "All numbers from 1 to 3 are present.",
      },
    ],
    constraints: ["1 <= n <= 10000"],
    starterCode: `function findMissingNumbers(nums, n) {\n  // Write your code here\n}`,
    testCases: [
      { input: [[4, 3, 2, 7, 8, 2, 3, 1], 8], expected: [5, 6] },
      { input: [[1, 2, 3], 3], expected: [] },
      { input: [[], 4], expected: [1, 2, 3, 4] },
    ],
    hint: "Put all numbers from nums into a Set, then loop i from 1 to n and collect any i not in the Set.",
    solution: `function findMissingNumbers(nums, n) {\n  const present = new Set(nums);\n  const missing = [];\n  for (let i = 1; i <= n; i++) {\n    if (!present.has(i)) {\n      missing.push(i);\n    }\n  }\n  return missing;\n}`,
    solutionExplanation:
      "1. Store all elements of nums in a Set for O(1) lookup.\n2. Loop i from 1 to n.\n3. If i is not in the Set, push it to missing.\n4. Return missing.",
  },
  {
    id: "JS-CODE-21",
    title: "Promise Implementation Concepts",
    difficulty: "Advanced",
    functionName: "simulatePromise",
    description:
      'Simulate how a Promise state machine handles `.then()` and `.catch()` chaining. Given `{ initial: { status: "fulfilled" | "rejected", value }, handlers: [{ type: "then" | "catch", action }] }`, process each handler in order:\n- `"then"` runs only if current status is `"fulfilled"`; `"catch"` runs only if current status is `"rejected"`.\n- Actions: `"double"` (value * 2), `"add10"` (value + 10), `"recoverZero"` (sets status to `"fulfilled"` and value to `0`), `"toError"` (sets status to `"rejected"` and value to `"Error"`), `"identity"` (keeps value).\n- Whenever a `"catch"` handler runs (except `"toError"`), status becomes `"fulfilled"`.\nReturn `{ status, value }`.',
    examples: [
      {
        input:
          'config = { initial: { status: "fulfilled", value: 5 }, handlers: [{ type: "then", action: "double" }, { type: "catch", action: "recoverZero" }, { type: "then", action: "add10" }] }',
        output: '{ status: "fulfilled", value: 20 }',
        explanation:
          "5 is doubled to 10. The catch is skipped because status is fulfilled. Then 10 + 10 = 20.",
      },
      {
        input:
          'config = { initial: { status: "rejected", value: "fail" }, handlers: [{ type: "then", action: "double" }, { type: "catch", action: "recoverZero" }, { type: "then", action: "add10" }] }',
        output: '{ status: "fulfilled", value: 10 }',
        explanation:
          "First then is skipped. Catch recovers to fulfilled with 0. Second then adds 10 -> 10.",
      },
    ],
    constraints: [
      'initial.status is "fulfilled" or "rejected".',
      'Each handler has valid type ("then" | "catch") and action.',
    ],
    starterCode: `function simulatePromise(config) {\n  // Write your code here\n}`,
    testCases: [
      {
        input: [
          {
            initial: { status: "fulfilled", value: 5 },
            handlers: [
              { type: "then", action: "double" },
              { type: "catch", action: "recoverZero" },
              { type: "then", action: "add10" },
            ],
          },
        ],
        expected: { status: "fulfilled", value: 20 },
      },
      {
        input: [
          {
            initial: { status: "rejected", value: "fail" },
            handlers: [
              { type: "then", action: "double" },
              { type: "catch", action: "recoverZero" },
              { type: "then", action: "add10" },
            ],
          },
        ],
        expected: { status: "fulfilled", value: 10 },
      },
      {
        input: [
          {
            initial: { status: "fulfilled", value: 3 },
            handlers: [
              { type: "then", action: "toError" },
              { type: "then", action: "double" },
            ],
          },
        ],
        expected: { status: "rejected", value: "Error" },
      },
    ],
    hint: "Keep track of current status and value. Loop through handlers: skip if handler.type does not match the current status, otherwise apply the action.",
    solution: `function simulatePromise(config) {\n  let status = config.initial.status;\n  let value = config.initial.value;\n  for (const h of config.handlers) {\n    if (h.type === "then" && status !== "fulfilled") continue;\n    if (h.type === "catch" && status !== "rejected") continue;\n    if (h.action === "double") {\n      status = "fulfilled";\n      value = value * 2;\n    } else if (h.action === "add10") {\n      status = "fulfilled";\n      value = value + 10;\n    } else if (h.action === "recoverZero") {\n      status = "fulfilled";\n      value = 0;\n    } else if (h.action === "toError") {\n      status = "rejected";\n      value = "Error";\n    } else if (h.action === "identity") {\n      status = "fulfilled";\n    }\n  }\n  return { status, value };\n}`,
    solutionExplanation:
      "1. Initialize status and value from config.initial.\n2. For each handler, skip it if status is not fulfilled for 'then' or not rejected for 'catch'.\n3. Apply the action and update status/value accordingly.\n4. Return { status, value }.",
  },
  {
    id: "JS-CODE-22",
    title: "Promise.all Implementation",
    difficulty: "Advanced",
    functionName: "simulatePromiseAll",
    description:
      'Simulate `Promise.all` behavior given an array of task objects `[{ status: "fulfilled" | "rejected", value, delay }]`. If all tasks fulfill, return `{ status: "fulfilled", value: [...] }` with values in the original input order (not by delay). If any task rejects, return `{ status: "rejected", reason }` for the rejected task with the smallest `delay` (tie-break by earliest index).',
    examples: [
      {
        input:
          'tasks = [{ status: "fulfilled", value: "A", delay: 30 }, { status: "fulfilled", value: "B", delay: 10 }]',
        output: '{ status: "fulfilled", value: ["A", "B"] }',
        explanation:
          "Both fulfill; Promise.all preserves the original array order.",
      },
      {
        input:
          'tasks = [{ status: "rejected", value: "E1", delay: 50 }, { status: "rejected", value: "E2", delay: 20 }]',
        output: '{ status: "rejected", reason: "E2" }',
        explanation: "E2 rejects earlier at delay 20, so Promise.all rejects with E2.",
      },
    ],
    constraints: ["tasks.length >= 0", "delay >= 0"],
    starterCode: `function simulatePromiseAll(tasks) {\n  // Write your code here\n}`,
    testCases: [
      {
        input: [
          [
            { status: "fulfilled", value: "A", delay: 30 },
            { status: "fulfilled", value: "B", delay: 10 },
          ],
        ],
        expected: { status: "fulfilled", value: ["A", "B"] },
      },
      {
        input: [
          [
            { status: "rejected", value: "E1", delay: 50 },
            { status: "rejected", value: "E2", delay: 20 },
          ],
        ],
        expected: { status: "rejected", reason: "E2" },
      },
      {
        input: [[]],
        expected: { status: "fulfilled", value: [] },
      },
    ],
    hint: "First find the rejected task with the smallest delay. If one exists, return rejected with its value; otherwise map tasks to their values.",
    solution: `function simulatePromiseAll(tasks) {\n  let earliestRejection = null;\n  for (const task of tasks) {\n    if (task.status === "rejected") {\n      if (!earliestRejection || task.delay < earliestRejection.delay) {\n        earliestRejection = task;\n      }\n    }\n  }\n  if (earliestRejection) {\n    return { status: "rejected", reason: earliestRejection.value };\n  }\n  return { status: "fulfilled", value: tasks.map((t) => t.value) };\n}`,
    solutionExplanation:
      "1. Scan tasks to find any rejected task, keeping the one with the smallest delay.\n2. If a rejected task was found, return { status: 'rejected', reason: earliestRejection.value }.\n3. Otherwise, return { status: 'fulfilled', value: tasks.map(t => t.value) }.",
  },
  {
    id: "JS-CODE-23",
    title: "Event Emitter",
    difficulty: "Advanced",
    functionName: "runEventEmitter",
    description:
      'Implement an EventEmitter inside `runEventEmitter(operations)` supporting `on(event, id, prefix)`, `off(event, id)`, and `emit(event, data)`. Each `emit` calls all active listeners for that event in registration order and records `prefix + data` in an output array. Return the output array.',
    examples: [
      {
        input:
          'operations = [{ type: "on", event: "msg", id: "1", prefix: "A:" }, { type: "emit", event: "msg", data: "hi" }, { type: "off", event: "msg", id: "1" }, { type: "emit", event: "msg", data: "bye" }]',
        output: '["A:hi"]',
        explanation:
          'Listener "1" receives "hi", then is removed before "bye" is emitted.',
      },
    ],
    constraints: ["operations is an array of valid operation objects."],
    starterCode: `function runEventEmitter(operations) {\n  // Write your code here\n}`,
    testCases: [
      {
        input: [
          [
            { type: "on", event: "msg", id: "1", prefix: "A:" },
            { type: "emit", event: "msg", data: "hi" },
            { type: "off", event: "msg", id: "1" },
            { type: "emit", event: "msg", data: "bye" },
          ],
        ],
        expected: ["A:hi"],
      },
      {
        input: [
          [
            { type: "on", event: "go", id: "1", prefix: "1-" },
            { type: "on", event: "go", id: "2", prefix: "2-" },
            { type: "emit", event: "go", data: "run" },
          ],
        ],
        expected: ["1-run", "2-run"],
      },
      {
        input: [[{ type: "emit", event: "none", data: "x" }]],
        expected: [],
      },
    ],
    hint: "Store listeners in an object mapping event names to arrays of { id, prefix }. Filter out matching id on 'off'.",
    solution: `function runEventEmitter(operations) {\n  const listeners = {};\n  const logs = [];\n  for (const op of operations) {\n    if (op.type === "on") {\n      if (!listeners[op.event]) listeners[op.event] = [];\n      listeners[op.event].push({ id: op.id, prefix: op.prefix });\n    } else if (op.type === "off") {\n      if (listeners[op.event]) {\n        listeners[op.event] = listeners[op.event].filter((l) => l.id !== op.id);\n      }\n    } else if (op.type === "emit") {\n      const list = listeners[op.event] || [];\n      for (const l of list) {\n        logs.push(l.prefix + op.data);\n      }\n    }\n  }\n  return logs;\n}`,
    solutionExplanation:
      "1. Maintain a listeners map from event name to an array of listener objects.\n2. On 'on', append the listener. On 'off', filter out the listener with matching id.\n3. On 'emit', loop through registered listeners and push prefix + data to logs.",
  },
  {
    id: "JS-CODE-24",
    title: "Closure-based Counter",
    difficulty: "Advanced",
    functionName: "runCounterOps",
    description:
      'Implement a `createCounter(start)` function using closures that returns an object with `inc()`, `dec()`, and `reset()` methods. `inc()` adds 1 and returns the new value, `dec()` subtracts 1 and returns the new value, and `reset()` restores `start` and returns it. Given `start` and an array `ops` (e.g. `["inc", "inc", "dec", "reset"]`), return the array of returned values.',
    examples: [
      {
        input: 'start = 0, ops = ["inc", "inc", "dec", "reset", "inc"]',
        output: "[1, 2, 1, 0, 1]",
        explanation: "Counter goes 0 -> 1 -> 2 -> 1 -> 0 -> 1.",
      },
    ],
    constraints: ['Each op is "inc", "dec", or "reset".'],
    starterCode: `function runCounterOps(start, ops) {\n  // Implement createCounter(start) using closures and run ops\n}`,
    testCases: [
      {
        input: [0, ["inc", "inc", "dec", "reset", "inc"]],
        expected: [1, 2, 1, 0, 1],
      },
      { input: [10, ["dec", "dec", "reset"]], expected: [9, 8, 10] },
      { input: [5, []], expected: [] },
    ],
    hint: "Keep a private `let count = start` variable inside createCounter(start) and return the three methods that read/modify it.",
    solution: `function runCounterOps(start, ops) {\n  function createCounter(initial) {\n    let count = initial;\n    return {\n      inc: () => ++count,\n      dec: () => --count,\n      reset: () => (count = initial),\n    };\n  }\n  const counter = createCounter(start);\n  return ops.map((op) => counter[op]());\n}`,
    solutionExplanation:
      "1. createCounter holds a private count variable in its closure.\n2. inc, dec, and reset update and return count.\n3. Call counter[op]() for each operation in ops and return the results.",
  },
  {
    id: "JS-CODE-25",
    title: "Memoization",
    difficulty: "Advanced",
    functionName: "runMemoizedSquare",
    description:
      "Write a `memoize(fn)` helper that caches function results based on the input argument. Use it inside `runMemoizedSquare(inputs)` to compute `n * n` for each number in `inputs`, and return `{ results, computeCount }` where `computeCount` is how many times the underlying square function actually executed (cache misses).",
    examples: [
      {
        input: "inputs = [2, 3, 2, 4, 3]",
        output: "{ results: [4, 9, 4, 16, 9], computeCount: 3 }",
        explanation:
          "2, 3, and 4 are computed once each; the second 2 and 3 use the cache.",
      },
    ],
    constraints: ["inputs is an array of integers."],
    starterCode: `function runMemoizedSquare(inputs) {\n  // Implement memoize(fn) and track computeCount\n}`,
    testCases: [
      {
        input: [[2, 3, 2, 4, 3]],
        expected: { results: [4, 9, 4, 16, 9], computeCount: 3 },
      },
      {
        input: [[5, 5, 5]],
        expected: { results: [25, 25, 25], computeCount: 1 },
      },
      { input: [[]], expected: { results: [], computeCount: 0 } },
    ],
    hint: "Inside memoize(fn), create a `const cache = new Map()`. If cache.has(arg), return cache.get(arg); otherwise compute, store, and return.",
    solution: `function runMemoizedSquare(inputs) {\n  let computeCount = 0;\n  function memoize(fn) {\n    const cache = new Map();\n    return function (arg) {\n      if (cache.has(arg)) {\n        return cache.get(arg);\n      }\n      const val = fn(arg);\n      cache.set(arg, val);\n      return val;\n    };\n  }\n  const square = memoize((n) => {\n    computeCount++;\n    return n * n;\n  });\n  const results = inputs.map((n) => square(n));\n  return { results, computeCount };\n}`,
    solutionExplanation:
      "1. memoize(fn) creates a Map to store cached results by argument.\n2. On cache hit, it returns the cached value without calling fn.\n3. On cache miss, it calls fn (incrementing computeCount), saves the result, and returns it.",
  },
  {
    id: "JS-CODE-26",
    title: "Currying",
    difficulty: "Advanced",
    functionName: "curriedMultiplySum",
    description:
      "Implement a `curry(fn)` helper that transforms a 3-argument function `fn(a, b, c) = a * b + c` so it can be called in chunks of arguments (e.g. `curried(2)(3)(4)` or `curried(2, 3)(4)`). Given `groups` (an array of argument chunk lists, like `[[[2], [3], [4]], [[2, 3], [4]]]`), apply the curried function to each group and return an array of results.",
    examples: [
      {
        input: "groups = [[[2], [3], [4]], [[2, 3], [5]]]",
        output: "[10, 11]",
        explanation: "2 * 3 + 4 = 10, and 2 * 3 + 5 = 11.",
      },
    ],
    constraints: ["Each group provides exactly 3 total arguments across its chunks."],
    starterCode: `function curriedMultiplySum(groups) {\n  // Implement curry(fn) and evaluate each chunked call group\n}`,
    testCases: [
      {
        input: [[[[2], [3], [4]], [[2, 3], [5]]]],
        expected: [10, 11],
      },
      {
        input: [[[[1, 2, 3]], [[4], [5, 6]]]],
        expected: [5, 26],
      },
      { input: [[]], expected: [] },
    ],
    hint: "In curry(fn), if args.length >= fn.length, call fn(...args). Otherwise return (...more) => curried(...args, ...more).",
    solution: `function curriedMultiplySum(groups) {\n  function curry(fn) {\n    return function curried(...args) {\n      if (args.length >= fn.length) {\n        return fn(...args);\n      }\n      return (...more) => curried(...args, ...more);\n    };\n  }\n  const calc = curry((a, b, c) => a * b + c);\n  return groups.map((chunks) => {\n    let current = calc;\n    for (const chunk of chunks) {\n      current = current(...chunk);\n    }\n    return current;\n  });\n}`,
    solutionExplanation:
      "1. curry(fn) checks if enough arguments have been collected (args.length >= fn.length).\n2. If not, it returns a function that collects more arguments.\n3. For each group, call current(...chunk) for every chunk until the final number is returned.",
  },
  {
    id: "JS-CODE-27",
    title: "Function Composition",
    difficulty: "Advanced",
    functionName: "composeOperations",
    description:
      'Implement a `compose(...fns)` helper that combines functions from right to left (`compose(f, g)(x)` equals `f(g(x))`). Given `value` and an array `ops` of operation names (`"double"`, `"addOne"`, `"square"`, `"negate"`), compose them in order and return the result applied to `value`.',
    examples: [
      {
        input: 'value = 3, ops = ["double", "addOne"]',
        output: "8",
        explanation:
          "Right-to-left: addOne(3) = 4, then double(4) = 8.",
      },
      {
        input: 'value = 3, ops = ["addOne", "double"]',
        output: "7",
        explanation: "Right-to-left: double(3) = 6, then addOne(6) = 7.",
      },
    ],
    constraints: ['Each op is "double", "addOne", "square", or "negate".'],
    starterCode: `function composeOperations(value, ops) {\n  // Implement compose(...fns) and apply it to value\n}`,
    testCases: [
      { input: [3, ["double", "addOne"]], expected: 8 },
      { input: [3, ["addOne", "double"]], expected: 7 },
      { input: [4, ["negate", "square"]], expected: -16 },
      { input: [5, []], expected: 5 },
    ],
    hint: "In compose(...fns), use fns.reduceRight((acc, fn) => fn(acc), initialValue).",
    solution: `function composeOperations(value, ops) {\n  function compose(...fns) {\n    return (x) => fns.reduceRight((acc, fn) => fn(acc), x);\n  }\n  const map = {\n    double: (x) => x * 2,\n    addOne: (x) => x + 1,\n    square: (x) => x * x,\n    negate: (x) => -x,\n  };\n  const fn = compose(...ops.map((name) => map[name]));\n  return fn(value);\n}`,
    solutionExplanation:
      "1. compose(...fns) returns a function taking x and applying reduceRight over fns.\n2. Map each operation name to its function.\n3. Compose them and call the resulting function with value.",
  },
  {
    id: "JS-CODE-28",
    title: "Retry Asynchronous Operations",
    difficulty: "Advanced",
    functionName: "simulateRetry",
    description:
      'Simulate retrying an operation that may fail. Given `outcomes` (an array of `"success"` or `"fail"` representing each attempt) and `maxRetries` (extra attempts allowed after the first try, so total attempts <= `1 + maxRetries`), return `{ success, attempts }` where `success` is true if `"success"` is reached within the allowed attempts.',
    examples: [
      {
        input: 'outcomes = ["fail", "fail", "success"], maxRetries = 2',
        output: "{ success: true, attempts: 3 }",
        explanation:
          "1 initial try + 2 retries = 3 attempts allowed; the 3rd attempt succeeds.",
      },
      {
        input: 'outcomes = ["fail", "fail", "success"], maxRetries = 1',
        output: "{ success: false, attempts: 2 }",
        explanation:
          "Only 2 attempts are allowed (1 + 1 retry), and both fail.",
      },
    ],
    constraints: ["maxRetries >= 0", "outcomes.length >= 1"],
    starterCode: `function simulateRetry(outcomes, maxRetries) {\n  // Write your code here\n}`,
    testCases: [
      {
        input: [["fail", "fail", "success"], 2],
        expected: { success: true, attempts: 3 },
      },
      {
        input: [["fail", "fail", "success"], 1],
        expected: { success: false, attempts: 2 },
      },
      {
        input: [["success"], 0],
        expected: { success: true, attempts: 1 },
      },
    ],
    hint: "Loop up to Math.min(outcomes.length, 1 + maxRetries) attempts and return immediately on 'success'.",
    solution: `function simulateRetry(outcomes, maxRetries) {\n  const maxAttempts = Math.min(outcomes.length, 1 + maxRetries);\n  for (let i = 0; i < maxAttempts; i++) {\n    if (outcomes[i] === "success") {\n      return { success: true, attempts: i + 1 };\n    }\n  }\n  return { success: false, attempts: maxAttempts };\n}`,
    solutionExplanation:
      "1. Compute maxAttempts = Math.min(outcomes.length, 1 + maxRetries).\n2. Loop through attempts; if outcomes[i] is 'success', return { success: true, attempts: i + 1 }.\n3. If no attempt succeeded, return { success: false, attempts: maxAttempts }.",
  },
  {
    id: "JS-CODE-29",
    title: "Async Task Queue",
    difficulty: "Advanced",
    functionName: "scheduleTaskQueue",
    description:
      "Simulate a FIFO async task queue with a fixed `concurrency` limit. Given `tasks` (`[{ id, duration }]`) and `concurrency`, assign each task in order to the worker that becomes free earliest (tie-break by lowest worker index). Return `{ completionOrder, totalTime }`, where `completionOrder` is sorted by finish time (tie-break by original task index) and `totalTime` is when the last task finishes.",
    examples: [
      {
        input:
          'tasks = [{ id: "A", duration: 4 }, { id: "B", duration: 2 }, { id: "C", duration: 3 }], concurrency = 2',
        output: '{ completionOrder: ["B", "A", "C"], totalTime: 5 }',
        explanation:
          "Worker 0 takes A (0->4), Worker 1 takes B (0->2). B finishes at 2, so Worker 1 takes C (2->5). Completion order: B (2), A (4), C (5).",
      },
    ],
    constraints: ["concurrency >= 1", "duration >= 0"],
    starterCode: `function scheduleTaskQueue(tasks, concurrency) {\n  // Write your code here\n}`,
    testCases: [
      {
        input: [
          [
            { id: "A", duration: 4 },
            { id: "B", duration: 2 },
            { id: "C", duration: 3 },
          ],
          2,
        ],
        expected: { completionOrder: ["B", "A", "C"], totalTime: 5 },
      },
      {
        input: [
          [
            { id: "T1", duration: 3 },
            { id: "T2", duration: 2 },
          ],
          1,
        ],
        expected: { completionOrder: ["T1", "T2"], totalTime: 5 },
      },
      {
        input: [[], 3],
        expected: { completionOrder: [], totalTime: 0 },
      },
    ],
    hint: "Maintain an array `workerFreeAt` of size `concurrency` initialized to 0. For each task, pick the worker with the smallest free time, record its finish time, and sort finished tasks.",
    solution: `function scheduleTaskQueue(tasks, concurrency) {\n  const workerFreeAt = new Array(concurrency).fill(0);\n  const finished = [];\n  for (let i = 0; i < tasks.length; i++) {\n    let bestWorker = 0;\n    for (let w = 1; w < concurrency; w++) {\n      if (workerFreeAt[w] < workerFreeAt[bestWorker]) {\n        bestWorker = w;\n      }\n    }\n    const endTime = workerFreeAt[bestWorker] + tasks[i].duration;\n    workerFreeAt[bestWorker] = endTime;\n    finished.push({ id: tasks[i].id, endTime, index: i });\n  }\n  finished.sort((a, b) => a.endTime - b.endTime || a.index - b.index);\n  const totalTime = finished.length ? finished[finished.length - 1].endTime : 0;\n  return {\n    completionOrder: finished.map((t) => t.id),\n    totalTime,\n  };\n}`,
    solutionExplanation:
      "1. Track when each of the `concurrency` workers becomes free.\n2. For each task, find the earliest-free worker and add task.duration to its free time.\n3. Sort completed tasks by endTime (then original index) to get completionOrder and totalTime.",
  },
  {
    id: "JS-CODE-30",
    title: "Nested Object Manipulation",
    difficulty: "Advanced",
    functionName: "getAndSetByPath",
    description:
      'Given an object `obj`, a dot-separated `getPath` (e.g. `"user.profile.name"`), a `setPath`, and `setValue`, return `{ foundValue, updatedObj }`. `foundValue` is the value at `getPath` (or `null` if any segment is missing). `updatedObj` is a deep copy of `obj` with `setPath` updated to `setValue` (creating intermediate objects if needed), without mutating `obj`.',
    examples: [
      {
        input:
          'obj = { user: { name: "Sam" } }, getPath = "user.name", setPath = "user.age", setValue = 20',
        output:
          '{ foundValue: "Sam", updatedObj: { user: { name: "Sam", age: 20 } } }',
        explanation: 'Reads "Sam" from user.name and sets user.age to 20.',
      },
    ],
    constraints: [
      "getPath and setPath are non-empty dot-separated keys.",
      "obj is a plain object.",
    ],
    starterCode: `function getAndSetByPath(obj, getPath, setPath, setValue) {\n  // Write your code here\n}`,
    testCases: [
      {
        input: [{ user: { name: "Sam" } }, "user.name", "user.age", 20],
        expected: {
          foundValue: "Sam",
          updatedObj: { user: { name: "Sam", age: 20 } },
        },
      },
      {
        input: [{ a: { b: 1 } }, "a.c.d", "a.c.d", 99],
        expected: {
          foundValue: null,
          updatedObj: { a: { b: 1, c: { d: 99 } } },
        },
      },
      {
        input: [{ x: 10 }, "x", "x", 42],
        expected: {
          foundValue: 10,
          updatedObj: { x: 42 },
        },
      },
    ],
    hint: "Split paths by '.'. Walk `obj` for `getPath` safely, deep-clone `obj`, then walk and create missing objects along `setPath` before assigning `setValue`.",
    solution: `function getAndSetByPath(obj, getPath, setPath, setValue) {\n  function clone(val) {\n    if (val === null || typeof val !== "object") return val;\n    if (Array.isArray(val)) return val.map(clone);\n    const out = {};\n    for (const k of Object.keys(val)) out[k] = clone(val[k]);\n    return out;\n  }\n  let cur = obj;\n  for (const key of getPath.split(".")) {\n    if (cur && typeof cur === "object" && key in cur) {\n      cur = cur[key];\n    } else {\n      cur = null;\n      break;\n    }\n  }\n  const updatedObj = clone(obj);\n  const setKeys = setPath.split(".");\n  let target = updatedObj;\n  for (let i = 0; i < setKeys.length - 1; i++) {\n    const k = setKeys[i];\n    if (!target[k] || typeof target[k] !== "object") {\n      target[k] = {};\n    }\n    target = target[k];\n  }\n  target[setKeys[setKeys.length - 1]] = setValue;\n  return { foundValue: cur, updatedObj };\n}`,
    solutionExplanation:
      "1. Traverse getPath key by key; if any key is missing, set foundValue to null.\n2. Deep-clone obj into updatedObj so the original is not mutated.\n3. Traverse setPath, creating empty objects for missing intermediate keys, and set the final key to setValue.",
  },
];
