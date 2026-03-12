import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";

import Exp1 from "./pages/Exp1_Profile";
import Exp2 from "./pages/Exp2_UserDashboard";
import Exp3 from "./pages/Exp3_Products";
import Exp4 from "./pages/Exp4_Styling";
import Exp5 from "./pages/Exp5_Auth";
import Exp6 from "./pages/Exp6_EnhancedProducts";
import Exp7 from "./pages/Exp7_RoutingForms";
import Exp8 from "./pages/Exp8_Context";
import Exp9 from "./pages/Exp9_Testing";
import Exp10 from "./pages/Exp10_Deployment";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <div className="container">
        <Routes>
          <Route path="/exp1" element={<Exp1 />} />
          <Route path="/exp2" element={<Exp2 />} />
          <Route path="/exp3" element={<Exp3 />} />
          <Route path="/exp4" element={<Exp4 />} />
          <Route path="/exp5" element={<Exp5 />} />
          <Route path="/exp6" element={<Exp6 />} />
          <Route path="/exp7" element={<Exp7 />} />
          <Route path="/exp8" element={<Exp8 />} />
          <Route path="/exp9" element={<Exp9 />} />
          <Route path="/exp10" element={<Exp10 />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
