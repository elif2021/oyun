

import { useState } from "react";
import { BrowserRouter as Router, Routes, Route, useNavigate } from "react-router-dom";
import Login from "./Login";
import AppPage from "./AppPage";
import "./index.css";


function App() {
  const [user, setUser] = useState(null);
  return (
    <Router>
      <Routes>
        <Route
          path="/"
          element={<Login onLogin={(u) => setUser(u)} />}
        />
        <Route
          path="/app"
          element={<AppPage user={user} onLogout={() => setUser(null)} />}
        />
      </Routes>
    </Router>
  );
}

export default App;
