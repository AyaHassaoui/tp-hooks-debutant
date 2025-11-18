// Compteur.js
import { useReducer } from 'react';

const initialState = 0;

function reducer(state, action) {
  switch (action.type) {
    case 'increment':
      return state + 1;
    case 'decrement':
      return state - 1;
    case 'reset':
      return 0;                 // 🆕 remet à zéro
    default:
      return state;
  }
}

function Compteur() {
  const [count, dispatch] = useReducer(reducer, initialState);

  return (
    <div>
      <p>Compteur : {count}</p>
      <button onClick={() => dispatch({ type: 'increment' })}>+1</button>
      <button onClick={() => dispatch({ type: 'decrement' })}>-1</button>

      <button onClick={() => dispatch({ type: 'reset' })}>Reset</button>
    </div>
  );
}

export default Compteur;
