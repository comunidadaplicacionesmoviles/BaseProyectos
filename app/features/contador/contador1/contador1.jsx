import useContador from '../hooks/useContador'
import { CONTADOR_TEXT } from '../constants/contador.constants'

export function Contador1({count, setCount}) { 

    const {handleIncrement, handleDecrement} = useContador(setCount)

  return (
        <>
            <h2>{CONTADOR_TEXT.TITLE}</h2>
            <p>{count}</p>
            <button onClick={count < 5 && handleIncrement}>{CONTADOR_TEXT.INCREMENT_BUTTON}</button>
            <button onClick={count > 0 ? handleDecrement : null}>{CONTADOR_TEXT.DECREMENT_BUTTON}</button>

        </>
  )
}