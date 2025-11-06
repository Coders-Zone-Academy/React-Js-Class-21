import { useState, useEffect } from "react";
import "./App.css";

//componente: que sirve logica (estados, props, ciclos de vida, etc) y contenido estatico
const Home = () => {
  useEffect(() => {
    console.log("hello home");
  }, []);

  return (
    <div>
      <h2>home component</h2>
    </div>
  );
};

//Elemento: que solamente sirve contenido estatico
const Button = () => (
  <div>
    <h2>button component</h2>
  </div>
);

function App() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h1>root component</h1>
      <Home />
      <Button />
    </div>
  );
}

export default App;
