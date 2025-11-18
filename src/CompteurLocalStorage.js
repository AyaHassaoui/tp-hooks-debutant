import { useLocalStorage } from './useLocalStorage';

function CompteurLocalStorage() {
  const [count, setCount] = useLocalStorage('compteur-persistant', 0);

  return (
    <div>
      <p>Compteur persistant : {count}</p>
      <button onClick={() => setCount(count + 1)}>+1</button>
      <button onClick={() => setCount(0)}>Reset</button>
    </div>
  );
}

export default CompteurLocalStorage;
