import logo from './logo.svg';
import './App.css';
import { Rout } from './components/routes';
import { Header } from './components/header';
import { Hero } from './components/herosection';
import { Footer } from './components/footer';

function App() {
  return (
    <div className="App">

      <Header></Header>
      <Rout>

      </Rout>
      <Footer></Footer>

    </div>
  );
}

export default App;
