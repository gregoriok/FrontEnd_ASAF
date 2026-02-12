import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout/Layout";
import Home from "./pages/Home";
import Squad from "./pages/Squad";
import Matches from "./pages/Matches";
import History from "./pages/History";
import FanArea from "./pages/FanArea";
import Store from "./pages/Store";
import Transparency from "./pages/Transparency";

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/elenco" element={<Squad />} />
        <Route path="/proximos-jogos" element={<Matches />} />
        <Route path="/historia" element={<History />} />
        <Route path="/transparencia" element={<Transparency />} />
        <Route path="/torcedor" element={<FanArea />} />
        <Route path="/loja" element={<Store />} />
      </Routes>
    </Layout>
  );
}

export default App;

