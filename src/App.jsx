import './App.css';
import Header from "./components/header/Header.jsx";
import Cards from "./components/cards/Cards.jsx";
import Search from "./components/search/Search.jsx";
import Filter from "./components/filter/Filter.jsx";

function App() {
    return (
        <div className="app">
            <Header/>
            <div className="wrapper">
                <div className="controls">
                    <Search/>
                    <Filter/>
                </div>
            <Cards/>
            </div>
        </div>)
}

export default App