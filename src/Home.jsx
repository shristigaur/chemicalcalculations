import React from 'react';
import './App.css';

export default function Home() {
  return (
    <div className="page-center">
      <div className="card wide">
        <h1>Interactive Chemical Calculation Simulator</h1>
        <p>
          Welcome — a small toolkit for common chemical calculations: molarity, dilution,
          ideal gas law, and molar mass. The site is interactive and validates inputs.
        </p>
        <p>
          Use the <strong>Simulator</strong> tab to try calculators. You can sign up or
          log in to save your work (UI only).
        </p>
      </div>
    </div>
  );
}
