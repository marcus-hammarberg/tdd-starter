# Rebel Alliance Payload Calculator 🚀

A TDD kata exploring how to get code that calls an external API under test — without hitting the network.

## The Premise

The Rebellion needs to know how much its crew weighs. Every kilogram counts when you're outrunning the Empire. You've inherited a function that calculates the total payload mass for a list of characters fetched from the [Star Wars API](https://swapi.info). It works.

But it can't be tested as the code is written right now. Or rather; it cannot be tested without calling to the external API. That is slow, brittle and not good unit-testing practice.

Go ahead, test the code by running

```bash
node --experimental-strip-types index.ts
```

and you should see a few console log statements that prints the result from calling the API.

Your mission: get it under test as unit test; no IO.

---

---

## The Task

Open `src/rebelPayload.ts`. The function `calculateRebelPayload()` is hardwired to the real API — `fetch()` is called right inside the business logic. That makes it untestable: slow, flaky, and dependent on a network you don't control.

**Get this code under test. Do not change what it does — only how it's structured.**

You should not need to touch the API to run your tests.

### Suggested steps

1. **Find the seam** — what is the single thing that makes this untestable?
1. **Define an interface** — describe only what `calculateRebelPayload()` actually needs from the outside world
1. **Write a Fake** — a real, working implementation of that interface that doesn't touch the network
1. **Refactor the function** — inject the interface instead of calling `fetch()` directly
1. **Write your tests** — drive out the business rules one at a time, red → green → refactor. Write the test in in a `src/rebelPayload.test.ts` file

### Business rules to cover

- Mass is summed across all characters
- Characters with mass `"unknown"` are counted but excluded from the total
- Characters not found on the API are silently ignored
- The result always contains: `totalKg`, `unknownCount`, `foundCount`

### Stretch goals

- What happens when the character list is empty?
- What if every character has unknown mass?
- There's a data quirk hiding in the mass field for at least one character. Can you find it with a test?

---

## Ground Rules

- Use **Fakes**, not Mocks. A Fake is a lightweight real implementation — no mock framework, no `vi.fn()`, no assertion magic baked into the test double itself.
- Your tests must not make any network calls.
- The production behavior of `calculateRebelPayload()` must not change.

---

## A Note on Fakes vs Mocks

A **Mock** is configured with expectations — it knows what calls to expect and fails if they don't happen. It's coupled to *how* your code works internally.

A **Fake** is a working implementation with simplified behavior — a real object that just doesn't hit the network. It's coupled only to the *interface*, not the internals.

For this kata, that distinction matters: we want tests that survive refactoring, not tests that break the moment you rename a method call.

---

## Reference: Character Data

A few characters to build your test data from:

| ID | Name | Mass |
|----|------|------|
| 1 | Luke Skywalker | 77 |
| 2 | C-3PO | 75 |
| 3 | R2-D2 | 32 |
| 4 | Darth Vader | 136 |
| 5 | Leia Organa | 49 |
| 66 | Luminara Unduli | unknown |

You don't need to fetch these — put them directly in your Fake.
