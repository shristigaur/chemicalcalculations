import React, { useState } from 'react';
import './Simulator.css';
import { molarity, dilution, idealGas, molarMass } from './utils/chem';

function MolarityCalc() {
  const [moles, setMoles] = useState('');
  const [liters, setLiters] = useState('');
  const [result, setResult] = useState(null);
  const [err, setErr] = useState('');

  const compute = () => {
    setErr('');
    try {
      const val = molarity(parseFloat(moles), parseFloat(liters));
      setResult(val);
    } catch (e) {
      setErr(e.message);
      setResult(null);
    }
  };

  return (
    <div className="calc-card">
      <h3>Molarity (M)</h3>
      <div className="row">
        <label>Moles (mol)</label>
        <input value={moles} onChange={(e) => setMoles(e.target.value)} />
      </div>
      <div className="row">
        <label>Volume (L)</label>
        <input value={liters} onChange={(e) => setLiters(e.target.value)} />
      </div>
      <button onClick={compute}>Compute</button>
      {err && <div className="error">{err}</div>}
      {result !== null && <div className="result">{result.toFixed(4)} M</div>}
    </div>
  );
}

function DilutionCalc() {
  const [c1, setC1] = useState('');
  const [v1, setV1] = useState('');
  const [c2, setC2] = useState('');
  const [result, setResult] = useState(null);
  const [err, setErr] = useState('');

  const compute = () => {
    setErr('');
    try {
      const val = dilution(parseFloat(c1), parseFloat(v1), parseFloat(c2));
      setResult(val);
    } catch (e) {
      setErr(e.message);
      setResult(null);
    }
  };

  return (
    <div className="calc-card">
      <h3>Dilution (C1V1 = C2V2)</h3>
      <div className="row">
        <label>C1 (M)</label>
        <input value={c1} onChange={(e) => setC1(e.target.value)} />
      </div>
      <div className="row">
        <label>V1 (L)</label>
        <input value={v1} onChange={(e) => setV1(e.target.value)} />
      </div>
      <div className="row">
        <label>C2 (M)</label>
        <input value={c2} onChange={(e) => setC2(e.target.value)} />
      </div>
      <button onClick={compute}>Compute V2</button>
      {err && <div className="error">{err}</div>}
      {result !== null && <div className="result">V2 = {result.toFixed(4)} L</div>}
    </div>
  );
}

function IdealGasCalc() {
  const [n, setN] = useState('');
  const [T, setT] = useState('273.15');
  const [V, setV] = useState('');
  const [result, setResult] = useState(null);
  const [err, setErr] = useState('');

  const compute = () => {
    setErr('');
    try {
      const nVal = parseFloat(n);
      const TVal = parseFloat(T);
      const pressureFn = idealGas(nVal, undefined, TVal);
      const p = pressureFn(parseFloat(V));
      setResult(p);
    } catch (e) {
      setErr(e.message);
      setResult(null);
    }
  };

  return (
    <div className="calc-card">
      <h3>Ideal Gas (P = nRT / V)</h3>
      <div className="row">
        <label>n (mol)</label>
        <input value={n} onChange={(e) => setN(e.target.value)} />
      </div>
      <div className="row">
        <label>T (K)</label>
        <input value={T} onChange={(e) => setT(e.target.value)} />
      </div>
      <div className="row">
        <label>V (L)</label>
        <input value={V} onChange={(e) => setV(e.target.value)} />
      </div>
      <button onClick={compute}>Compute P (atm)</button>
      {err && <div className="error">{err}</div>}
      {result !== null && <div className="result">P = {result.toFixed(4)} atm</div>}
    </div>
  );
}

function MolarMassCalc() {
  const [formula, setFormula] = useState('');
  const [result, setResult] = useState(null);
  const [err, setErr] = useState('');

  const compute = () => {
    setErr('');
    try {
      const val = molarMass(formula.trim());
      setResult(val);
    } catch (e) {
      setErr(e.message);
      setResult(null);
    }
  };

  return (
    <div className="calc-card">
      <h3>Molar Mass</h3>
      <div className="row">
        <label>Formula (e.g. H2O)</label>
        <input value={formula} onChange={(e) => setFormula(e.target.value)} />
      </div>
      <button onClick={compute}>Compute</button>
      {err && <div className="error">{err}</div>}
      {result !== null && <div className="result">M = {result.toFixed(4)} g/mol</div>}
    </div>
  );
}

export default function Simulator() {
  return (
    <div className="simulator-page">
      <h2>Simulator</h2>
      <div className="grid">
        <MolarityCalc />
        <DilutionCalc />
        <IdealGasCalc />
        <MolarMassCalc />
      </div>
    </div>
  );
}
