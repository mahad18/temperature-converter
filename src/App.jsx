import { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import "./App.css";

export default function App() {
  const [celsius, setCelsius] = useState("");
  const [fahrenheit, setFahrenheit] = useState("");
  const [history, setHistory] = useState([]);

  const handleCtoF = () => {
    const c = parseFloat(celsius);
    if (isNaN(c)) return;
    const f = (c * 9) / 5 + 32;
    setFahrenheit(f.toFixed(2));
    setHistory([{ type: "C→F", input: c, output: f.toFixed(2) }, ...history]);
  };

  const handleFtoC = () => {
    const f = parseFloat(fahrenheit);
    if (isNaN(f)) return;
    const c = ((f - 32) * 5) / 9;
    setCelsius(c.toFixed(2));
    setHistory([{ type: "F→C", input: f, output: c.toFixed(2) }, ...history]);
  };

  return (
    <Router>
      <div className="app">
        {/* Navbar */}
        <nav className="navbar">
          <Link to="/" className="nav-link">Home</Link>
          <Link to="/temp-converter" className="nav-link">Temperature Converter</Link>
        </nav>

        <Routes>
          <Route
            path="/"
            element={
              <div className="center-screen">
                <h1 className="main-heading">Welcome</h1>
              </div>
            }
          />
          <Route
            path="/temp-converter"
            element={
              <div className="converter-page">
                <h1 className="main-heading">Temperature Converter</h1>

                <div className="converter-container">
                  {/* Celsius to Fahrenheit */}
                  <div className="converter-box">
                    <label className="input-label">Celsius:</label>
                    <input
                      type="number"
                      value={celsius}
                      onChange={(e) => setCelsius(e.target.value)}
                      className="input-field"
                    />
                    <button className="btn btn-blue" onClick={handleCtoF}>
                      Convert to Fahrenheit
                    </button>
                    {fahrenheit !== "" && (
                      <p className="result">
                        Result: <span>{fahrenheit} °F</span>
                      </p>
                    )}
                  </div>

                  {/* Fahrenheit to Celsius */}
                  <div className="converter-box">
                    <label className="input-label">Fahrenheit:</label>
                    <input
                      type="number"
                      value={fahrenheit}
                      onChange={(e) => setFahrenheit(e.target.value)}
                      className="input-field"
                    />
                    <button className="btn btn-green" onClick={handleFtoC}>
                      Convert to Celsius
                    </button>
                    {celsius !== "" && (
                      <p className="result">
                        Result: <span>{celsius} °C</span>
                      </p>
                    )}
                  </div>
                </div>

                {/* History */}
                <div className="history-box">
                  <h2 className="history-heading">Conversion History</h2>
                  {history.length === 0 ? (
                    <p className="no-history">No conversions yet.</p>
                  ) : (
                    <ul className="history-list">
                      {history.map((item, index) => (
                        <li key={index}>
                          [{item.type}] {item.input} → {item.output}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            }
          />
        </Routes>
      </div>
    </Router>
  );
}