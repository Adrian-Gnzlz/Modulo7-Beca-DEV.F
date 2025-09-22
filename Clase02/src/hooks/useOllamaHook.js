import { useState } from 'react'

function useOllamaHook() {
    const [respuesta, setRespuesta] = useState('')
    const [error, setError] = useState(null)
    const [cargando, setCargando] = useState(false)

    const enviarPrompt = async (promptUsuario) => {
        setCargando(true)
        setRespuesta('')
        setError(null)

        try {
        const res = await fetch('http://localhost:11434/api/generate', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
            model: 'deepseek-r1:1.5b',
            prompt: promptUsuario,
            max_tokens: 500,
            stream: true
            })
        })

        if (!res.ok || !res.body) throw new Error('Respuesta inválida')

        const reader = res.body.getReader()
        const decoder = new TextDecoder('utf-8')
        let buffer = ''

        while (true) {
            const { value, done } = await reader.read()
            if (done) break

            buffer += decoder.decode(value, { stream: true })
            const lineas = buffer.split('\n')
            buffer = lineas.pop()

            for (const linea of lineas) {
            if (!linea.trim()) continue
            try {
                const parseado = JSON.parse(linea)
                if (parseado.done) return
                if (parseado.response) {
                setRespuesta((prev) => prev + parseado.response)
                }
            } catch (err) {
                console.warn('Error parseando línea JSON', err, linea)
            }
            }
        }
        } catch (err) {
        setError(err.message || 'Error en streaming')
        } finally {
        setCargando(false)
        }
    }

    return { enviarPrompt, respuesta, error, cargando }
}

export default useOllamaHook
