import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import UserProfilePreview from "./pages/UserProfilePreview";
import EventsListing from "./pages/EventsListing";
import EventDetail from "./pages/EventDetail";
import CategoriesListing from "./pages/CategoriesListing";
import Layout from "./components/Layout";

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/admin/users" replace />} />

        {/* All Admin routes wrapped in Layout */}
        <Route element={<Layout />}>
          <Route path="/admin/users" element={<LandingPage />} />
          <Route path="/user/:userId" element={<UserProfilePreview />} />
          <Route path="/admin/categories" element={<CategoriesListing />} />
          <Route path="/admin/events" element={<EventsListing />} />
          <Route path="/admin/events/:id" element={<EventDetail />} />
        </Route>
      </Routes>
    </Router>
  );
};

export default App;
