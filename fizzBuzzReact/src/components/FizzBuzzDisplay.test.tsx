import { render, screen } from '@testing-library/react'
import { FizzBuzzDisplay } from './FizzBuzzDisplay'

it('renders Fizz when given 3', () => {
  render(<FizzBuzzDisplay num={3} />)
  expect(screen.getByText('Fizz')).toBeInTheDocument()
})