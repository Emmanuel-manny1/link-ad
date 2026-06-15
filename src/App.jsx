import "./index.css";
import "./AD.css";
import "./App.css";
// import { CampaignDetails } from "./Components/campaign-details";

import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Landing } from "./Pages/landing";
import { Roles } from "./Pages/Roles";
import { Login } from "./Pages/login";
import { Registration } from "./Pages/registration";
import { DashBoard } from "./Pages/dashboard";
import { Explore } from "./Pages/explore-billboard";
import { Details } from "./Pages/details";
import { Campaigns } from "./Pages/campaign";
import { Review } from "./Pages/review";
import { Payment } from "./Pages/payment";
import { Message } from "./Pages/message";
import { CampaignDetail } from "./Pages/campaign-detail";
import { SaveListing } from "./Pages/save-listing";
import { DashboardLayout } from "./Components/dashboard-layout";

function App() {
  return (
    // <div className="bg-gray-100 min-h-screen">

    //  <CampaignDetails/>

    // </div>

    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/roles" element={<Roles />} />
        <Route path="/registration" element={<Registration />} />
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<DashboardLayout />}>
          <Route index path="/dashboard" element={<DashBoard />} />
          <Route path="explore-billboard" element={<Explore />} />
          <Route path="details" element={<Details />} />
          <Route path="campaign" element={<Campaigns />} />
          <Route path="review" element={<Review />} />
          <Route path="payment" element={<Payment />} />
          <Route path="message" element={<Message />} />
          <Route path="campaign-detail" element={<CampaignDetail />} />
          <Route path="save-listing" element={<SaveListing />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
