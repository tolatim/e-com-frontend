import Footer from "./components/layout/Footer";
import Navbar from "./components/layout/Navbar";
import AppRoutes from "./routes/AppRoutes";
import { ToastContainer } from "react-toastify";

function App() {
  return (
    <>
      <Navbar />
      <AppRoutes />
      <ToastContainer />
      <Footer />
    </>
  );
}

export default App;