import LogButton from "./components/LogButton.jsx";
import CustomButton from "./components/CustomButton.jsx";
import Counter from "./components/Counter.jsx";
import TextToggle from "./components/TextToggle.jsx";
import ColorSwitcher from "./components/ColorSwitcher.jsx";
import TimeoutCount from "./components/TimeoutCount.jsx";
import CounterWithLog from "./components/CounterWithLog.jsx";


function App() {
    return (
        <>
            <LogButton/>
            <CustomButton
                label="Сохранить"
                onPress={() => console.log('Сохраняем...')}
            />
            <Counter/>
            <TextToggle/>
            <ColorSwitcher/>
            <TimeoutCount/>
            <CounterWithLog/>
        </>
    )
}

export default App