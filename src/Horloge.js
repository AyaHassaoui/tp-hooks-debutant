import { useEffect, useState } from 'react';

function Horloge() {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const id = setInterval(() => {
      setNow(new Date());
    }, 1000);

    // Nettoyage de l'effet
    return () => clearInterval(id);
  }, []);

  return (
    <p>
      Date et heure actuelles :{' '}
      {now.toLocaleDateString()} {now.toLocaleTimeString()}
    </p>
  );
}

export default Horloge;
