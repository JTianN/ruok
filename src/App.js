
import './App.css';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Header from './components/Home';
import Home from './components/Home';


function App() {
  return (

    // <div>This is a new web site</div>
    <BrowserRouter>
    <Routes>
      <Route path='/' element = {<Home></Home>}></Route>

      

    </Routes>
    </BrowserRouter>
  );
}

export default App;
