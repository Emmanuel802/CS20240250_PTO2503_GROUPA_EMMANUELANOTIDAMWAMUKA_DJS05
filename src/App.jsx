import { Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage";
import ShowDetail from "./pages/ShowDetail";

/**
 * Root component of the Podcast Explorer app.
 * Sets up main routing for the application.
 */
export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/show/:showId" element={<ShowDetail />} />
    </Routes>
  );
}
