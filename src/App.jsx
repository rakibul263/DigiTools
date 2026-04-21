import { Suspense, useState } from "react";
import "./App.css";
import Banner from "./components/Home/Banner";
import Footer from "./components/Layout/Footer";
import Footer2 from "./components/Layout/Footer2";
import Tools from "./components/Tools/Tools";
import Navbar from "./components/Layout/Navbar";
import Pricing from "./components/UI/Pricing";
import Status from "./components/Home/Status";
import Steps from "./components/Home/Steps";
import Cart from "./components/UI/Cart";
import ToolsHeadingTabs from "./components/Tools/ToolsHeadingTabs";
import { ToastContainer } from "react-toastify";

const getTool = async () => {
  const res = await fetch("/data.json");
  return res.json();
};

const toolPromise = getTool();
function App() {
  const [activeTab, setActiveTab] = useState("Products");
  const [carts, setCarts] = useState([]);

  return (
    <>
      <Navbar carts={carts} />
      <Banner />
      <Status />
      <ToolsHeadingTabs
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        carts={carts}
      />

      <Suspense
        fallback={
          <div>
            <span className="loading loading-spinner text-primary"></span>
            <span className="loading loading-spinner text-secondary"></span>
            <span className="loading loading-spinner text-accent"></span>
            <span className="loading loading-spinner text-neutral"></span>
          </div>
        }
      >
        {activeTab === "Products" && (
          <Tools toolPromise={toolPromise} carts={carts} setCarts={setCarts} />
        )}
      </Suspense>
      {activeTab === "Carts" && <Cart carts={carts} setCarts={setCarts} />}

      <Steps />
      <Pricing />
      <Footer />
      <Footer2 />
      <ToastContainer />
    </>
  );
}

export default App;
