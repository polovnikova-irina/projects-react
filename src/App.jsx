
import Modal from "./Modal.jsx";
import Greeting from "./Greeting.jsx";
import AccessMessage from "./AccessMessage.jsx";

function App() {
    return (
<>
    <AccessMessage age={5}/>
    <Greeting></Greeting>
    <Modal title={'О нас'}>
        <p>Наша команда разрабатывает образовательные проекты на React.</p>
        </Modal>
</>
        )
}

export default App