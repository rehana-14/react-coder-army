
import { createRoot } from 'react-dom/client'
// import App from './App.jsx'
// import Counter from './Counter.jsx';
// import List from './List.jsx';
import Clock from './Clock.jsx';

console.log(<h1>Hello Coder</h1>);

const element = document.createElement("h1");
element.textContent = "Hello Coders";

console.dir(element);

createRoot(document.getElementById('root')).render(
  <>
    <Clock></Clock>

  </>  
)
