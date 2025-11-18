import Compteur from './Compteur';
import FocusInput from './FocusInput';
import CompteurRendu from './CompteurRendu';
import ListeArticles from './ListeArticles';
import Timer from './Timer';
import CompteurLocalStorage from './CompteurLocalStorage';
import Horloge from './Horloge';

function App() {
  return (
    <div className="App">
      <h1>TP Hooks Avancés – Niveau Débutant</h1>

      <h2>Compteur avec useReducer</h2>
      <Compteur />

      <h2>Mettre le focus avec useRef</h2>
      <FocusInput />

      <h2>Compteur de rendus</h2>
      <p>Regarde la console pour voir le nombre de rendus.</p>
      <CompteurRendu />

      <h2>Liste d’articles avec useFetch</h2>
      <ListeArticles />

      <h2>Timer avec nettoyage d’effet</h2>
      <Timer />

      {/* 🆕 Exercice : useLocalStorage */}
      <h2>Compteur persistant avec useLocalStorage</h2>
      <CompteurLocalStorage />

      {/* 🆕 Exercice : date & heure actuelle */}
      <h2>Horloge en temps réel</h2>
      <Horloge />
    </div>
  );
}

export default App;
