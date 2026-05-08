import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [iss, setIss] = useState(null);

  useEffect(() => {
    fetchISS();
  }, []);

  const fetchISS = async () => {
    const res = await axios.get(
      "https://api.wheretheiss.at/v1/satellites/25544"
    );

    setIss(res.data);
  };

  return (
    <div style={{
      background:"#111",
      color:"white",
      minHeight:"100vh",
      padding:"20px"
    }}>
      <h1>🚀 ISS Dashboard</h1>

      {iss && (
        <>
          <p>Latitude: {iss.latitude}</p>
          <p>Longitude: {iss.longitude}</p>
          <p>Speed: {iss.velocity} km/h</p>
        </>
      )}
    </div>
  );
}

export default App;
