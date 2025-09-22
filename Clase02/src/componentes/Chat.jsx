import { useState, useContext } from 'react'
import useOllamaHook from '../hooks/useOllamaHook'
import { ChatContexto } from '../contexto/ChatContexto'

function Chat() {
    const [entrada, setEntrada] = useState('')
    const { enviarPrompt, respuesta, cargando } = useOllamaHook()
    const { dispatch } = useContext(ChatContexto)

    const manejarEnvio = async (e) => {
        e.preventDefault()
        await enviarPrompt(entrada)
        dispatch({ type: 'AGREGAR', payload: { prompt: entrada, respuesta } })
        setEntrada('')
    }

    return (
        <div className="chat">
        <h1>Clon ChatGPT con Ollama</h1>
        <form onSubmit={manejarEnvio}>
            <input
            type="text"
            value={entrada}
            onChange={(e) => setEntrada(e.target.value)}
            placeholder="Escribe tu mensaje..."
            />
            <button type="submit" disabled={cargando}>
            {cargando ? 'Cargando...' : 'Enviar'}
            </button>
        </form>
        <div className="respuesta">
            <p>{respuesta}</p>
        </div>
        </div>
    )
}

export default Chat
