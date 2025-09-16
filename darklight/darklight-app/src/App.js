import React,{userState} from 'react';
import logo from './logo.svg';
import './App.css';

function App() {
  const[theme,setTheme]=useState("light");
  const toggleTheme=()=>{
    setTheme(theme==="light" ? "dark":"light");
  };
  return (
    <div className={`app ${theme}`}>
      <h1>Toggle Theme</h1>
      <p> Current Theme:{theme}</p>
      <button onclick={toggleTheme}>Switch to{theme=="light"?"dark":"light"}Mode</button>
    </div>
  );
}
export default App;