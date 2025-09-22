import Chat from './componentes/Chat'
import Historial from './componentes/Historial'
import { ChatProvider } from './contexto/ChatContexto'

function App() {
  return (
    <ChatProvider>
      <div className="contenedor">
        <Chat />
        <Historial />
      </div>
    </ChatProvider>
  )
}

export default App
