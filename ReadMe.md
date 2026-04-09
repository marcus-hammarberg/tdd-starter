# Starter-kit for TDD learning sessions

TDD stands for Test Driven Development and means that we start all development with test and then write production code. TDD is test-first coding.

TDD follow 3 phases:

1. **RED** - write a _failing_ test, that tests the next little step in your logic. This test should fail since that code doesn't exist yet.
1. **GREEN** - make the test pass in the simplest way you can, without making other tests RED
1. **REFACTOR** - make the code _Good_ (tm). Ensure there are no duplication and that code follow coding standards and rules. Also make sure the algorithm is effective.
1. Repeat until you are done with the application

## Get started with this repository

This repo is tagged with two checkpoints:

- **`start`** — a clean starting point with the test framework set up and no solutions
- **`solutions`** — includes all implemented kata solutions

To begin from the clean starting point:

```bash
git checkout start
npm i
```

If you want to work on your own branch from there:

```bash
git checkout -b my-solutions start
npm i
```

To see the solutions:

```bash
git checkout solutions
npm i
```

### Writing your first test

1. Install dependencies with `npm i`
1. Create a test file; `touch kata.test.ts`
1. Write a first test:

    ```ts
    import {describe, test, expect } from "vitest";

    describe("kata", () => {
      test("1 should be '1'", () => {
        expect(fizzBuzzSingle(1)).toBe("1");
      })
    });
    ```

1. Run the tests with `npm run test` (or `npm t`)
1. See the test fail with `ReferenceError: fizzBuzzSingle is not defined` - RED
1. Make the test pass by implementing the fizzBuzzSingle function, in the same file

  ```ts
  const fizzBuzzSingle = (num: number) : string => "1";
  ```

1. Watch the test pass by running `npm t` and that it is GREEN.
1. Move the function to a separate file - REFACTOR
1. Run tests continuously with `npm run test:watch`
1. Ensure that the test is still passing
1. What should the next test be?

## 3 Laws of TDD

These laws helps us take small simple steps through the TDD process.

1. You may not write any production code unless it is to make a failing unit test pass.
1. You may not write more of a unit test than is sufficient to fail (not compiling is considered a failure).
1. You may not write more production code than is sufficient to pass the currently failing unit test

## ZOMBIE Tests

ZOMBIES is a heuristic for deciding what test to write next in TDD. It has two dimensions:

**Sequential progression (ZOM) — this is the happy path:**

- **Z**ero: post-conditions of a just-created or empty object
- **O**ne: transition from zero to one (first meaningful input)
- **M**any / More complex: generalize to multiple items

**Cross-cutting concerns (BIE) — explore these at every ZOM step:**

- **B**oundary behaviors: edge cases at transitions
- **I**nterface definition: let tests shape the API
- **E**xceptional behavior: error and abuse cases

**S**imple Scenarios, Simple Solutions: keep both simple throughout.

Work through ZOM sequentially. At each step, ask: are there Boundary, Interface, or Exception tests to write here before moving on?

This replaces the "happy path first, sad path second" pattern. Instead of batching all success cases then all error cases, interleave them: at each ZOM step, write relevant Boundary, Interface, and Exception tests before moving to the next step.

## Implemented katas

NO. SNEAK. PEAK. These are suggested solutions, not the one and only way to do it. It is also the end-result, whereas the TDD is much about the journey helping the developer step by step.

But I have implemented a few cases that one often stumble upon when first started.

1. [FizzBuzz kata](./fizzBuzz/) this is a good starting point as the problem is pretty easy to understand. Good for focusing on the rules and steps of TDD itself.
1. [Fibonacci kata](./fibo/) here's another kata that helps us to understand the basics of TDD
1. [FizzBuzz react](./fizzBuzzReact/) a simple React component that uses the React framework (in a simple website). It shows how to test components as units
1. [Refactoring an un-testable code base](./rebelPayloadCalculator/) refactor a function that calls an external API to be testable without IO.
1. [Dependency injection](./di/) - I noticed that the rebel Payload calculator was doing to many things at once. This is an easier step up from pure functions, showing very basic dependency injection
