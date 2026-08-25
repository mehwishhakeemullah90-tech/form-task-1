import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import FormPage from "./pages/FormPage";
import CardPage from "./pages/CardPage";

function App() {

  const [user, setUser] = useState(null);

  return (
    <BrowserRouter>

      <Routes>

        <Route
          path="/"
          element={<FormPage setUser={setUser} />}
        />

        <Route
          path="/card"
          element={<CardPage user={user} />}
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;