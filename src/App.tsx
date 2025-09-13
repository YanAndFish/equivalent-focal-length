import { Calculator } from './components/Calculator';
import { CAMERA_FORMATS, CALCULATION_MODES } from './data/cameraFormats';
import './App.css'

function App() {
  return (
    <div className="app">
      <Calculator
        formats={CAMERA_FORMATS}
        calculationModes={CALCULATION_MODES}
      />
    </div>
  )
}

export default App
