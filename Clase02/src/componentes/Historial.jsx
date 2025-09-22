import { useContext } from 'react'
import { ChatContexto } from '../contexto/ChatContexto'

function Historial() {
    const { estado } = useContext(ChatContexto)

    return (
        <div className="historial">
        <h2>Historial</h2>
        <ul>
            {estado.historial.map((item, i) => (
            <li key={i}>
                <strong>Usuario:</strong> {item.prompt}
                <br />
                <strong>IA:</strong> {item.respuesta}
            </li>
            ))}
        </ul>
        </div>
    )
}

export default Historial
