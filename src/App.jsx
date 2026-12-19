import {
  BrowserRouter as Router,
  Route,
  Routes,
  useLocation,
} from "react-router-dom";
import { useEffect } from "react";
import Home from "./pages/Home";
import NavBar from "./pages/NavBar";

export default function App() {
  return (
    <Router>
      <NavBar />
      <Routes>
        <Route path="/" element={<HomeWithScroll />} />
        <Route path="*" element={<HomeWithScroll />} />
      </Routes>
    </Router>
  );
}

function HomeWithScroll() {
  const location = useLocation();

  // scroll to the section in the URL hash (e.g. /#contact);
  // depends on location so clicking the same link again still scrolls
  useEffect(() => {
    const id = location.hash.replace("#", "");
    if (!id) return;
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  }, [location]);

  return <Home />;
}
