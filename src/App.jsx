import Pacientes from "./Pacientes"
import Clinicas from "./Clinicas"
import Medicos from "./Medicos"
function App(){
  return(
    <div>
      <h1>Gestion de Clinicas</h1>
      <Pacientes></Pacientes>
      <Medicos></Medicos>
      <Clinicas></Clinicas>
      
    </div>
  )
}
export default App;