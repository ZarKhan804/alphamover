import { Routes, Route } from "react-router-dom";

import Home from "./Pages/Home";
import About from "./Pages/About";
import Services from "./Pages/Services";
import DomesticMoving from "./Pages/DomesticMoving";
import InternationalMoving from "./Pages/InternationalMoving";
import OfficeRelocation from "./Pages/OfficeRelocation";
import PackingServices from "./Pages/PackingServices";
import WarehouseStorage from "./Pages/WarehouseStorage";
import VehicleTransportation from "./Pages/VehicleTransportation";
import AirCargo from "./Pages/AirCargo";
import SeaCargo from "./Pages/SeaCargo";
import RoadFreight from "./Pages/RoadFreight";
import Tracking from "./Pages/Tracking";
import Gallery from "./Pages/Gallery";
import Contact from "./Pages/Contact";
import Quote from "./Pages/Quote";
import Lahore from "./Pages/Lahore";
import Multan from "./Pages/Multan";
import Peshawar from "./Pages/Peshawar";
import Quetta from "./Pages/Quetta";
import Rawalpindi from "./Pages/Rawalpindi";
import Faisalabad from "./Pages/Faisalabad";
import Gujranwala from "./Pages/Gujranwala";
import Bahawalpur from "./Pages/Bahawalpur";
import IslamabadPackersMovers from "./Pages/IslamabadPackersMovers";

import ScrollToTopPage from "./Components/ScrollToTopPage";

function App() {
  return (
    <>
      <ScrollToTopPage />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/domestic-moving" element={<DomesticMoving />} />
        <Route path="/international-moving" element={<InternationalMoving />} />
        <Route path="/office-relocation" element={<OfficeRelocation />} />
        <Route path="/packing-services" element={<PackingServices />} />
        <Route path="/warehouse-storage" element={<WarehouseStorage />} />
        <Route
          path="/vehicle-transportation"
          element={<VehicleTransportation />}
        />
        <Route path="/air-cargo" element={<AirCargo />} />
        <Route path="/sea-cargo" element={<SeaCargo />} />
        <Route path="/road-freight" element={<RoadFreight />} />
        <Route path="/tracking" element={<Tracking />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/quote" element={<Quote />} />
        <Route path="/lahore-packers-movers" element={<Lahore />} />
        <Route path="/multan-packers-movers" element={<Multan />} />
        <Route path="/peshawar-packers-movers" element={<Peshawar />} />
        <Route path="/quetta-packers-movers" element={<Quetta />} />
        <Route path="/rawalpindi-packers-movers" element={<Rawalpindi />} />
        <Route path="/faisalabad-packers-movers" element={<Faisalabad />} />
        <Route path="/gujranwala-packers-movers" element={<Gujranwala />} />
        <Route path="/bahawalpur-packers-movers" element={<Bahawalpur />} />
        <Route
          path="/islamabad-packers-movers"
          element={<IslamabadPackersMovers />}
        />
      </Routes>
    </>
  );
}

export default App;
