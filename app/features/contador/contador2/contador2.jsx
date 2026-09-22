import useContador from '../hooks/useContador'
import { CONTADOR_TEXT } from '../constants/contador.constants'

export function Contador2({count, setCount}) { 

    const {handleIncrement, handleDecrement} = useContador(setCount)

  return (
        <>
            <h2>{CONTADOR_TEXT.TITLE}</h2>
            <p>{count}</p>
            <button onClick={handleIncrement} disabled={count >= 5}>{CONTADOR_TEXT.INCREMENT_BUTTON}</button>
            <button onClick={handleDecrement} disabled={count <= 0}>{CONTADOR_TEXT.DECREMENT_BUTTON}</button>
        </>
  )
}