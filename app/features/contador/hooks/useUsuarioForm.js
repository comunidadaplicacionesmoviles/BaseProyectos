import { useState } from 'react'

function useUsuarioForm() {
    const [nombre, setNombre] = useState('')
    const [edad, setEdad] = useState('')

    const formularioValido =
        nombre.trim() !== '' && edad !== ''

    return {
        nombre,
        edad,
        setNombre,
        setEdad,
        formularioValido
    }
}

export default useUsuarioForm