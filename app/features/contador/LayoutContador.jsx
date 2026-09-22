import { useState } from 'react'
import { Contador1 } from './contador1/contador1'
import { Contador2 } from './contador2/contador2'
import { ContadorUsuario } from './contadorUsuario/contadorUsuario'

export function LayoutContador() { 

    const [count, setCount] = useState(0) 
    const [users, setUsers] = useState(0)

    return (
        <>
            <Contador1 count={count} setCount={setCount}/>
            <Contador2 count={count} setCount={setCount}/>
            <ContadorUsuario count={users} setCount={setUsers}/>
        </>
  )
}