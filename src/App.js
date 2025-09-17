import logo from "./logo.svg";
import "./App.css";
// import Booklist from './booklist';
// import booklist2 from './booklist2';
// import { UseStateData } from './UseState/UseStateData';
// import { UseStateData01 } from './UseState/UseStateData01';
// import { UseStateCounter } from './UseState/UseStateCounter';
// import { UseStateArrayOfObjects } from './UseState/UseStateArrayOfObjects';
// import { UseEffect01 } from './UseEffect/UseEffect01';
import { UseRefHook } from './UseRefHook/UseRefHook';
// import { Hero } from "./Hero";
function App() {
  return (
    <div className="App">
      {/* //   {/* <UseStateData></UseStateData> */}
      {/* <UseStateData01></UseStateData01> */}
      {/* <UseStateCounter></UseStateCounter> */}
      {/* //   <UseStateArrayOfObjects></UseStateArrayOfObjects> */}
      {/* <UseEffect01></UseEffect01> */}
      <UseRefHook></UseRefHook>
      {/* <Hero></Hero> */}
    </div>
  );
}

export default App;
