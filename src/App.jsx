import { useEffect, useState } from "react";

function App() {
  const [color, setColor] = useState('black');

  useEffect(() => {
    const timer = setTimeout(() => {
      setColor('pink');
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div>
      <div style={{
        backgroundColor: color,
        paddingTop: 120,
        width: 140,
        height: 180,
        margin: "auto"
      }}>

      </div>
    </div>
  );
}

export default App;