# VERY small React App showing how to TDD this app

I built this to show how to build a React component using TDD. We will build a very simple FizzBuzz kata that just returns what a number should be in Fizz Buzz world (1 => 1, 3 => Fizz or 15 => FizzBuzz for example).

## Replicate the setup of this application

1. Run these commands, one by one - to create a little harness web application to view our component in:

    ```bash
    npm create vite@latest tdd-fizzbuzz-react -- --template react-ts --no-interactive
    cd tdd-fizzbuzz-react
    npm install
    npm install -D @testing-library/react @testing-library/jest-dom jsdom vitest
    npx scradd . test "vitest run"
    npx scradd . "test:watch" "vitest --watch"
    ```

1. Then create this `vite.config.ts` file in the root of the `tdd-fizzbuzz-react`

    ```ts
    import { defineConfig } from 'vite'
    import react from '@vitejs/plugin-react'

    export default defineConfig({
      plugins: [react()],
      test: {
        environment: 'jsdom',
        globals: true,
        setupFiles: './src/test-setup.ts',
      },
    })
    ```

1. Create this file as `src/test-setup.ts`

    ```ts
    import '@testing-library/jest-dom'
    ```

1. Make sure that `tsconfig.app.json` (just that one, there are several) has these value, in addition to everything else it has

    ```ts
    {
      "compilerOptions": {
        "types": ["vitest/globals", "@testing-library/jest-dom"]
      }
    }
    ```

1. Copy the [Fizz Buzz kata production and test](../fizzBuzz/) to `/src/lib/`
1. Run the tests `npm run test` and ensure that it works before moving on.

## Write the first test

1. Create this file in the `/src/components/FizzBuzz.test.tsx` file:

    ```tsx
    import { render, screen } from '@testing-library/react'

    it('renders Fizz when given 3', () => {
      render(<FizzBuzz num={3} />)
      expect(screen.getByText('Fizz')).toBeInTheDocument()
    })
    ```

1. This fails (`npm run test`), since the `FizzBuzz` react component doesn't exist. Create it at `/src/FizzBuzz.tsx`
1. Make the test pass
