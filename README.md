# TypeScript Learning Journey

This repository documents my TypeScript learning progress through **7 solved problems** and **4 technical blog posts**.  
The problems showcase core TypeScript concepts such as functions, type guards, generics, interfaces, OOP, and utility types, while the blog posts connect theory with real‑world code examples.

---

## Problems Solved

### Problem 1: `filterEvenNumbers`

A function that takes an array of numbers and returns a new array containing only the even numbers.

**Example usage:**
```ts
filterEvenNumbers();[1][2][3][4][5][6]
// →[2][4][6]
```

---

### Problem 2: `reverseString`

A function that takes a string as input and returns its reversed version.

**Example usage:**
```ts
reverseString("typescript");
// → "tpircsepyt"
```

---

### Problem 3: `StringOrNumber` type guard (`checkType`)

A union type `StringOrNumber` and a function `checkType` that uses type guards to return `"String"` if the input is a string, or `"Number"` if the input is a number.

**Example usage:**
```ts
checkType("Hello");
// → "String"

checkType(42);
// → "Number"
```

---

### Problem 4: `getProperty` (generic function with constraints)

A generic function that takes an object and a key, then safely returns the value of that key using constraints to ensure the key exists on the object.

**Example usage:**
```ts
const user = { id: 1, name: "John Doe", age: 21 };
getProperty(user, "name");
// → "John Doe"
```

---

### Problem 5: `Book` interface & `toggleReadStatus`

An interface `Book` with properties `title`, `author`, and `publishedYear`, plus a function `toggleReadStatus` that returns a new object with an added `isRead` property (default: `true`).

**Example usage:**
```ts
const myBook = {
  title: "TypeScript Guide",
  author: "Jane Doe",
  publishedYear: 2024
};
toggleReadStatus(myBook);
// → {
//      title: "TypeScript Guide",
//      author: "Jane Doe",
//      publishedYear: 2024,
//      isRead: true
//    }
```

---

### Problem 6: `Person` & `Student` (OOP: inheritance)

A base class `Person` with `name` and `age`, and a subclass `Student` that adds a `grade` property and a `getDetails` method that returns a formatted string.

**Example usage:**
```ts
const student = new Student("Alice", 20, "A");
student.getDetails();
// → "Name: Alice, Age: 20, Grade: A"
```

---

### Problem 7: `getIntersection`

A function that takes two arrays of numbers and returns a new array containing only the elements present in both arrays.

**Example usage:**
```ts
getIntersection(, );[3][4][5][6][7][1][2]
// →[4][5][3]
```

---

## Blog Posts

I have written **4 blog posts** (2 selected for evaluation) covering the following TypeScript topics with clear explanations and code examples.

### 1. `any` vs `unknown` and type narrowing

- Why `any` is labeled a **type safety hole**  
- Why `unknown` is a safer choice when handling unpredictable data  
- How **type narrowing** (`typeof`, `instanceof`, type guards) keeps code expressive yet type‑safe  

### 2. `Pick` and `Omit` utility types

- How `Pick<T, K>` and `Omit<T, K>` create **specialized "slices"** of a master interface  
- How they prevent code duplication and keep the codebase **DRY (Don’t Repeat Yourself)**  
- Real‑world examples using domain models such as `User`, `APIPayload`, and `PublicUser`

### 3. Generics for reusable, strictly typed components

- How generics let you write **reusable functions and components**  
- How TypeScript keeps them **strictly typed** regardless of the data structures passed in  
- Usage patterns in services, utilities, and UI components

### 4. OOP pillars in TypeScript: Inheritance, Polymorphism, Abstraction, Encapsulation

- How these four pillars help **manage logic** and **reduce complexity**  
- How they scale well in **large‑scale TypeScript projects**  
- Concrete examples using classes, interfaces, and design patterns

---

## How to use this repository

1. Clone the repository:
   ```bash
   git clone <your-repo-url>
   cd <your-repo-name>
   ```
2. Install dependencies (if any `package.json` exists):
   ```bash
   npm install
   ```
3. Run TypeScript files:
   ```bash
   npx ts-node src/problem-1.ts
   # or compile and run:
   npx tsc
   node dist/problem-1.js
   ```

---

Happy coding and learning TypeScript! 🚀
