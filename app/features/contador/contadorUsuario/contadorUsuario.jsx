import useContador from '../hooks/useContador'
import useUsuarioForm from '../hooks/useUsuarioForm'
import { CONTADOR_TEXT } from '../constants/contador.constants'

export function ContadorUsuario({ count, setCount }) {
    const { handleIncrement } = useContador(setCount)
    const {
        nombre,
        edad,
        setNombre,
        setEdad,
        formularioValido
    } = useUsuarioForm()

    return (
        <>
            <h2>{CONTADOR_TEXT.INICIAR_BUTTON}</h2>
            <p>{count}</p>

            <p>{CONTADOR_TEXT.NOMBRE_INPUT}</p>
            <input
                type="text"
                id="nombre"
                name="nombre"
                value={nombre}
                onChange={(event) => setNombre(event.target.value)}
                required
            />

            <p>{CONTADOR_TEXT.EDAD_INPUT}</p>
            <input
                type="number"
                id="edad"
                name="edad"
                value={edad}
                onChange={(event) => setEdad(event.target.value)}
                required
            />

            <button
                onClick={handleIncrement}
                disabled={!formularioValido}
            >
                {CONTADOR_TEXT.INICIAR_BUTTON}
            </button>
        </>
    )
}