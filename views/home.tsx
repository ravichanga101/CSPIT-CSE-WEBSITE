// views/home.tsx
// Equivalent of home.php
// Each PHP include('include/xxx.php') maps to a component below.
// Stub components are in components/home/ — replace each with real content.

import HomeSlider from "@/components/home/HomeSlider";
import AboutUs from "@/components/home/AboutUs";
import BestPractices from "@/components/home/BestPractices";
import VisionMission from "@/components/home/VisionMission";
import Certifications from "@/components/home/Certifications";
import StudentChapter from "@/components/home/StudentChapter";
import CareerDevelopment from "@/components/home/CareerDevelopment";
import MajorRecruiters from "@/components/home/MajorRecruiters";
import Testimonials from "@/components/home/Testimonials";
import Gallery from "@/components/home/Gallery";
import ContactUs from "@/components/home/ContactUs";

export default function HomePage() {
  return (
    <>
      {/* include('include/home_slider.php') */}
      <HomeSlider />

      {/* include('include/about_us.php') */}
      <AboutUs />

      {/* include('include/best_practices.php') */}
      <BestPractices />

      {/* include('include/vision_mission.php') */}
      <VisionMission />

      {/* include('include/facutly_slider.php') — commented out in original PHP */}
      {/* <FacultySlider /> */}

      {/* include('include/certifications.php') */}
      <Certifications />

      {/* include('include/student_chapter.php') */}
      <StudentChapter />

      {/* include('include/career_development.php') */}
      <CareerDevelopment />

      {/* include('include/major_recruiters.php') */}
      <MajorRecruiters />

      {/* include('include/testimonials.php') */}
      <Testimonials />

      {/* include('include/gallery.php') */}
      <Gallery />

      {/* include('include/contact_us.php') */}
      <ContactUs />
    </>
  );
}
