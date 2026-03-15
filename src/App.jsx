import React from "react";
import {
  Route,
  Routes,
} from "react-router-dom";
import "./App.css";
import Login from "./pages/Login";
import List from "./pages/List";

function App() {
  return (
    <>
      <Routes>
          <Route path="/"  element={<Login/>}/>
          <Route path="/list" element={<List />} />
      </Routes>
    </>
  );
}

export default App;
