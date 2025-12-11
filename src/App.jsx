import Info from "./components/Info";
import About from "./components/About";
import Interest from "./components/Interest";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="card-container">
      <Info></Info>
      <About></About>
      <Interest></Interest>
      <Footer></Footer>
    </div>
  );
}
