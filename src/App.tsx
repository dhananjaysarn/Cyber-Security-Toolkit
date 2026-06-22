import { BrowserRouter, Routes, Route } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import PasswordChecker from "./pages/PasswordChecker";
import HashGenerator from "./pages/HashGenerator";
import Base64Tool from "./pages/Base64Tool";
import PasswordGenerator from "./pages/PasswordGenerator";
import UrlChecker from "./pages/UrlChecker";
import FileIntegrity from "./pages/FileIntegrity";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard />} />

        <Route
          path="/password-checker"
          element={<PasswordChecker />}
        />

        <Route
          path="/hash-generator"
          element={<HashGenerator />}
        />

        <Route
          path="/base64"
          element={<Base64Tool />}
        />

        <Route
          path="/password-generator"
          element={<PasswordGenerator />}
        />

        <Route
          path="/url-checker"
          element={<UrlChecker />}
        />

        <Route
          path="/file-integrity"
          element={<FileIntegrity />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;