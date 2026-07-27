import { useState } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route
} from "react-router-dom";

import Login from "./Login";
import AppPage from "./AppPage";
import CharacterSelect from "./CharacterSelect";

import "./index.css";

function App() {
  const [user, setUser] = useState(null);
  const [selectedCharacter, setSelectedCharacter] = useState(null);

  const handleCharacterSelect = (characterData) => {
    setSelectedCharacter(characterData);

    console.log("Seçilen karakter:", characterData);

    /*
     * Arena ekranını oluşturduğumuzda burada
     * navigate("/arena") kullanılabilir.
     */
  };

  return (
    <Router>
      <Routes>
        <Route
          path="/"
          element={
            <Login
              onLogin={(username) => setUser(username)}
            />
          }
        />

        <Route
          path="/app"
          element={
            <AppPage
              user={user}
              onLogout={() => setUser(null)}
            />
          }
        />

        <Route
          path="/character"
          element={
            <CharacterSelect
              user={user}
              onCharacterSelect={handleCharacterSelect}
            />
          }
        />
      </Routes>
    </Router>
  );
}

export default App;