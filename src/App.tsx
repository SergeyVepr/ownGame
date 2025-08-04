import './App.css'
import {BrowserRouter, Route, Routes} from "react-router";
import Game from "./components/Game.tsx";
import Login from "./components/Login.tsx";

function App() {


    return (
        <BrowserRouter>
            <Routes>
                <Route path="/game" element={<Game/>}/>
                <Route path="/" element={<Login/>}/>
            </Routes>
        </BrowserRouter>
    )
}

export default App
