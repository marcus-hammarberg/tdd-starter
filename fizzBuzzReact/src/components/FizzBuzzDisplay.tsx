import {fizzBuzzSingle} from '../lib/fizzBuzzer'
export const FizzBuzzDisplay = ({num}: {num:number}) => {

  return (
    <div>{fizzBuzzSingle(num)}</div>
  )
}