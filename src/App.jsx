import { useState } from 'react';
import './App.css';
import Home from './Home';
import Simulator from './Simulator';
import Login from './Login';
import Signup from './Signup';

export default function App() {
  const [route, setRoute] = useState('home');

  const render = () => {
    switch (route) {
      case 'sim':
        return <Simulator />;
      case 'login':
        return <Login onSwitch={() => setRoute('signup')} />;
      case 'signup':
        return <Signup onSwitch={() => setRoute('login')} />;
      case 'home':
      default:
        return <Home />;
    }
  };

  return (
    <div>
      <header className="site-header">
        <nav>
          <button onClick={() => setRoute('home')}>Home</button>
          <button onClick={() => setRoute('sim')}>Simulator</button>
          <button onClick={() => setRoute('login')}>Login</button>
          <button onClick={() => setRoute('signup')}>Sign Up</button>
        </nav>
      </header>
      <main>{render()}</main>
    </div>
  );
}
