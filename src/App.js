import {Routes, Route} from"react-router-dom";
import HomePage from "./pages/HomePages";
import CalculatorPage from "./pages/KalkulatorPage";
function App() {
  return ( 
  <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/kalkulator" element={<CalculatorPage/>} />
  </Routes>
  )
}
export default App;