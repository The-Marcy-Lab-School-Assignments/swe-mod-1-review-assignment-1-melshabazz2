# Short Responses

For this short response assignment, aim to write a response with the following qualities (your instructor will give you feedback on these areas):
- [] Addresses all parts of the prompt
- [] Accurately uses relevant technical terminology
- [] Is free of grammar and spelling mistakes (double check with grammarly!)
- [] Uses markdown to enhance readability (preview in VS Code with Command/Control + Shift + V)
- [] Is easy to comprehend

For each prompt below, write your response in the space provided. Aim to answer each prompt in 2-5 concise sentences. Make sure to preview your markdown to check how it is rendered before submitting.

## Prompt 1

Using the code block below, explain what it means for a function call to be an "expression that resolves/evaluates to a value."

```js
const double = (num) => {
  return num * 2;
}

const result = double(5);
```

In your response, make sure to cover the following details:
1. Explain what an "expression" is.
2. Explain how it is determined what value a function call will resolve/evaluate to.
3. Explain why function calls sometimes resolve/evaluate to `undefined`.

### Response 1

Your response...
- An expression is any piece of code that produces a value.
- A function call evaluates to whatever the function returns.
 Ex: 
 ```js 
 const multiply = (num) => {
  return num * 2
 }
 const result = multiply(2)
 ```
 - multiply will run, in the function num becomes 2 and is multiplied by 2 and the function will return 4.

 - A function evaluates to undefined when:
      - 1: when the function has no return statement
      - 2: when a function has a return but doesnt return a value
---

## Prompt 2

Analyze the following code. Then, fill in the template below with the callstack and the values of all variables at the moment when the `getFirstLetter()` function has just been called *for the first time* but has NOT yet returned.

```js
const buildProfile = (firstName, lastName, age) => {
  const fullName = createFullName(firstName, lastName);
  const initials = extractInitials(firstName, lastName);
  const bio = `${fullName} (${initials}) - Age: ${age}`;
  return bio;
}

const createFullName = (first, last) => {
  const fullName = first + " " + last;
  return fullName;
}

const extractInitials = (first, last) => {
  const firstInitial = getFirstLetter(first); // <--- we're in this function call
  const lastInitial = getFirstLetter(last);
  return firstInitial + lastInitial;
}

const getFirstLetter = (name) => {
  // ***draw the callstack at this moment before the return***
  return name[0].toUpperCase();
}

const userProfile = buildProfile("reuben", "ogbonna", 24);
console.log(userProfile); // reuben ogbonna (RO) - Age: 24
```

**Your response should include:**

1. A diagram of the callstack showing all functions currently executing (most recent calls at the top)
2. All variables in each scope with their current values
   - Use `waiting` for variables waiting to receive a value from a function call
   - Use `undefined` for variables not yet assigned a value

### Response 2

```
---------------------------
| getFirstLetter(name)   |  <-- currently running
---------------------------
| extractInitials(first, last) |
---------------------------
| buildProfile(firstName, lastName, age) |
---------------------------
| global execution context |
---------------------------

buildProfile = function
createFullName = function
extractInitials = function
getFirstLetter = function
userProfile = undefined   // waiting for buildProfile() to return


Callstack: (recent calls at the top)
---------------------------
[           ]
[           ]
[           ]
[           ]


Variables by Scope:
---------------------------
Global Scope:
- buildProfile = ?
- createFullName = ?
- extractInitials = ?
- getFirstLetter = ?
- userProfile = ?

buildProfile() scope:
- firstName = "reuben"
- lastName = "ogbonna"
- age = 24
- fullName = "reuben ogbonna
- initials = waiting
- bio = undefined

createFullName() scope:
- (list any parameters/variables)

extractInitials() scope:
- first = "reuben"
- last = "ogbonna"
- firstInitial = waiting
- lastInitial = undefined

getFirstLetter() scope:
- name = "reuben"
```

---

## Prompt 3

These two code snippets look similar but behave differently. Explain what each one prints and WHY they produce different results. Use the proper scope terminology in your explanation. Feel free to run these code blocks.

Example A:

```js
let count = 0;

const incrementA = () => {
  count = count + 1;
}

incrementA();
console.log(count);
```

Example B

```js
let count = 0;

const incrementB = () => {
  let count = 0;
  count = count + 1;
}

incrementB();
console.log(count);
```

### Response 3

Your response...
- ``count`` in ``incrementA()`` refers to the global variable because there is no local variable with the same name. so the function updates the global count.

- In ``incrementB()``, ``let count = 0`` creates a local variable.
- This hides the global ``count``.
- The local count is incremented.
- When ``console.log(count)``runs it prints the global count which was never changed.

- Example A updates the global scope and Example B updates a local scope, and does nothing to the global scope.

---

## Prompt 4

You need to remove a student's name from an array of enrolled students. Your coworker suggests two approaches:

```js
// Approach A:
const index = students.indexOf(nameToRemove);
students.splice(index, 1);

// Approach B:
const newStudents = [];
for (let i = 0; i < students.length; i++) {
  if (students[i] !== nameToRemove) {
    newStudents.push(students[i]);
  }
}
```

Which approach would you choose and why? In your answer, identify at least one potential bug and explain the tradeoff between these approaches.

### Response 4

Your response...
- The better approach to choose would be Approach B because:
    - it avoids accidentally deleting anything. 
    - creates a new aray
    - good for debugging because yo never mutate the original array
    - it also avoids the ``-1`` bug
- Potential Bug: In approach A if the name is not found ``indexOf`` returns ``-1``

---

## Prompt 5

Label the basic array methods below with a 1-sentence description of what they do. Indicate with `(mutating)` or `(non-mutating)` whether or not the method directly mutates the array

### Response 5

- `push(value)` -  adds a value to the end of the array. (mutating)
- `pop()` - removes and returns the last item in the array. (mutating)
- `shift()` - removes and returns the first item in the array. (mutating)
- `unshift(value)` - adds a value to the beginning of the array. (mutating)
- `splice(index, deleteCount)` - removes and/ or inserts elements at a specific position. (mutating)
- `slice(start, end)` - returns a new array containing a portion of the original. (non-mutatiing)
