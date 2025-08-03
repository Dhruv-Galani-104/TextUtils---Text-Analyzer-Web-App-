import "./App.css";
import Alert from "./components/Alert";
import Navabar from "./components/Navabar";
import About from "./components/About";
import TextForm from "./components/TextForm";
import React, { useState } from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";

function App() {
  const [mode, setmode] = useState("light");
  const [alert, setAlert] = useState(null);

  const showAlert = (message, type) => {
    setAlert({ msg: message, type: type });
    setTimeout(() => setAlert(null), 1500);
  };

  const togglemode = () => {
    if (mode === "light") {
      setmode("dark");
      document.body.style.backgroundColor = "#051650";
      showAlert("Dark Mode has been enabled", "success");
      document.title = "D-Web App - Dark Mode";
    } else {
      setmode("light");
      document.body.style.backgroundColor = "white";
      showAlert("Light Mode has been enabled", "success");
      document.title = "D-Web App - Light Mode";
    }
  };

  return (
    <>
      <Router>
        <Navabar
          mode={mode}
          togglemode={togglemode}
          title="Faastify"
          firstSection="Home"
          secondSection="Service"
          thirdSection="About"
          fourSection="Contact"
        />
        <Alert alert={alert} />

        <div className="container my-3">
          <Routes>
            <Route path="/about" element={<About />} />
            <Route
              path="/"
              element={
                <TextForm
                  showAlert={showAlert}
                  heading="Enter the text to analyze below"
                  mode={mode}
                />
              }
            />
          </Routes>
        </div>
      </Router>
    </>
  );
}

export default App;
