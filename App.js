import { useEffect, useState } from "react";

function App() {
  const [data, setData] = useState(null);
  const [date, setDate] = useState(""); // For the date picker

  // Fetch APOD for today or selected date
  const fetchAPOD = async (selectedDate) => {
    try {
      let url = "http://localhost:5000/api/apod";
      if (selectedDate) {
        url += `?date=${selectedDate}`;
      }
      const res = await fetch(url);
      const apodData = await res.json();
      setData(apodData);
    } catch (err) {
      console.error(err);
    }
  };

  // Initial fetch (today's APOD)
  useEffect(() => {
    fetchAPOD();
  }, []);

  if (!data) return <h1>Loading...</h1>;

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>NASA APOD Explorer</h1>

      {/* Date Picker */}
      <div style={{ marginBottom: "20px" }}>
        <label>Select Date: </label>
        <input
          type="date"
          value={date}
          max={new Date().toISOString().split("T")[0]}
          onChange={(e) => setDate(e.target.value)}
        />
        <button onClick={() => fetchAPOD(date)}>View</button>
      </div>

      {/* APOD Content */}
      <h2>{data.title}</h2>
      {data.media_type === "image" ? (
        <img src={data.url} alt="apod" width="600" />
      ) : (
        <iframe
          title="apod-video"
          src={data.url}
          width="600"
          height="400"
          frameBorder="0"
          allow="autoplay; encrypted-media"
          allowFullScreen
        ></iframe>
      )}
      <p>{data.explanation}</p>
      {data.copyright && <p>© {data.copyright}</p>}
    </div>
  );
}

export default App;
