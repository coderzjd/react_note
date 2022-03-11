import Test from './components/react-router的基本使用/Test'
import { BrowserRouter, HashRouter } from 'react-router-dom'
function App() {
  return (
    <>
      <BrowserRouter>
        <Test></Test>
      </BrowserRouter>
    </>
  )
}

export default App
