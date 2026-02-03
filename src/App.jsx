import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import Exp1 from "./exp_1";
// import Exp2 from "./exp_2";
// import Exp3 from "./exp_3";
// import Exp4 from "./exp_4";

function App() {
  return (
    <BrowserRouter>
      <nav style={{ padding: "10px", background: "#eee" }}>
        <Link to="/exp1">Exp 1</Link>{" | "}
        {/* <Link to="/exp2">Exp 2</Link>{" | "}
        <Link to="/exp3">Exp 3</Link>{" | "}
        <Link to="/exp4">Exp 4</Link> */}
      </nav>

      <Routes>
        <Route path="/exp1" element={<Exp1 />} />
        {/* <Route path="/exp2" element={<Exp2 />} />
        <Route path="/exp3" element={<Exp3 />} />
        <Route path="/exp4" element={<Exp4 />} /> */}
      </Routes>
    </BrowserRouter>
  );
}

export default App;
