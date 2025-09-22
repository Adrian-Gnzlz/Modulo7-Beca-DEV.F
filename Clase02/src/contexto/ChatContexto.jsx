import { createContext, useReducer } from 'react'

const EstadoInicial = {
    historial: []
    }

    function chatReducer(estado, accion) {
    switch (accion.type) {
        case 'AGREGAR':
        return { ...estado, historial: [...estado.historial, accion.payload] }
        default:
        return estado
    }
    }

    export const ChatContexto = createContext()

    export function ChatProvider({ children }) {
    const [estado, dispatch] = useReducer(chatReducer, EstadoInicial)

    return (
        <ChatContexto.Provider value={{ estado, dispatch }}>
        {children}
        </ChatContexto.Provider>
    )
}
