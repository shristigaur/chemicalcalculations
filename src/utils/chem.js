export function molarity(moles, liters) {
  if (liters <= 0) throw new Error('Volume must be > 0 L');
  return moles / liters;
}

export function dilution(c1, v1, c2) {
  if (v1 <= 0) throw new Error('Volume must be > 0');
  return (c1 * v1) / c2;
}

export function idealGas(n, R = 0.082057, T = 273.15) {
  // P = nRT / V -> returns pressure in atm for given n (mol), V (L), T (K)
  // Here we will return function to compute P given V
  return function pressure(V) {
    if (V <= 0) throw new Error('Volume must be > 0 L');
    return (n * R * T) / V;
  };
}

export function molarMass(formula) {
  // Simple parser for formulas like H2O, C6H12O6 - supports elements with one- or two-letter symbols and integer counts
  const table = {
    H: 1.0079,
    He: 4.0026,
    Li: 6.941,
    Be: 9.0122,
    B: 10.811,
    C: 12.0107,
    N: 14.0067,
    O: 15.9994,
    F: 18.9984,
    Ne: 20.1797,
    Na: 22.9897,
    Mg: 24.305,
    Al: 26.9815,
    Si: 28.0855,
    P: 30.9738,
    S: 32.065,
    Cl: 35.453,
    K: 39.0983,
    Ar: 39.948,
    Ca: 40.078,
    Fe: 55.845,
    Zn: 65.38,
    Ag: 107.8682,
    Au: 196.9665,
  };

  let i = 0;
  let mass = 0;
  while (i < formula.length) {
    let ch = formula[i];
    if (ch === '(') {
      // not supporting groups in this simple parser
      i++;
      continue;
    }
    let elem = ch;
    i++;
    if (i < formula.length && formula[i] === formula[i].toLowerCase()) {
      elem += formula[i];
      i++;
    }
    // read digits
    let numStr = '';
    while (i < formula.length && /[0-9]/.test(formula[i])) {
      numStr += formula[i];
      i++;
    }
    const count = numStr ? parseInt(numStr, 10) : 1;
    const atMass = table[elem];
    if (!atMass) throw new Error(`Unknown element: ${elem}`);
    mass += atMass * count;
  }
  return mass;
 }
