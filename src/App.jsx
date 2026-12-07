import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/layout/Layout";
import Home from "./pages/Home";
import AboutUs from "./pages/AboutUs";
import Team from "./pages/Team";
import Governance from "./pages/Governance";
import Partners from "./pages/Partners";
import ForestManagement from "./pages/ForestManagement";
import ForestRestoration from "./pages/ForestRestoration";
import BeeFarming from "./pages/BeeFarming";
import PrimateSanctuaries from "./pages/PrimateSanctuaries";
import Approach from "./pages/Approach";
import Projects from "./pages/Projects";
import ProjectDetail from "./pages/ProjectDetail";
import SuccessStory from "./pages/SuccessStory";
import Landscapes from "./pages/Landscapes";
import Blog from "./pages/Blog";
import BlogDetail from "./pages/BlogDetail";
import Contact from "./pages/Contact";
import Donate from "./pages/Donate";
import SignIn from "./pages/SignIn";
import SignUp from "./pages/SignUp";
import TermsAndConditions from "./pages/TermsAndConditions";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import NotFound from "./pages/NotFound";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Standalone Auth & Error Pages */}
        <Route path="/sign-in" element={<SignIn />} />
        <Route path="/sign-up" element={<SignUp />} />

        {/* Standard Layout Pages */}
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<AboutUs />} />
          <Route path="team" element={<Team />} />
          <Route path="governance" element={<Governance />} />
          <Route path="partners" element={<Partners />} />

          {/* Dedicated Program & Approach Pages */}
          <Route path="approach" element={<Approach />} />
          <Route path="forest-management" element={<ForestManagement />} />
          <Route path="forest-restoration" element={<ForestRestoration />} />
          <Route path="bee-farming" element={<BeeFarming />} />
          <Route path="primate-sanctuaries" element={<PrimateSanctuaries />} />

          <Route path="projects" element={<Projects />} />
          <Route path="projects/:id" element={<ProjectDetail />} />
          <Route path="landscapes" element={<Landscapes />} />
          <Route path="our-success-story" element={<SuccessStory />} />
          <Route path="blog" element={<Blog />} />
          <Route path="blog/:id" element={<BlogDetail />} />
          <Route path="contact" element={<Contact />} />
          <Route path="donate" element={<Donate />} />
          <Route path="terms" element={<TermsAndConditions />} />
          <Route path="privacy" element={<PrivacyPolicy />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
