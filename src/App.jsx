import { Canvas } from '@react-three/fiber'
import './App.css'
import Exprience from './Component/Exprience'
import { OrbitControls } from '@react-three/drei'

function App() {
  return (
   <div className='container'>
    
    <Canvas>
      <OrbitControls/>
      <Exprience />
    </Canvas> 
    </div>
  )
}

export default App
