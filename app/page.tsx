import Certifications from "@/components/Certifications";
import Clinics from "@/components/Clinics";
import ConditionsWeTreat from "@/components/ConditionsWeTreat";
import Gallery from "@/components/Gallery";
import Hero from "@/components/Hero";
import MeetTheDoctor from "@/components/MeetTheDoctor";
import OurServices from "@/components/OurServices";
import PatientQuestions from "@/components/PatientQuestions";
import Reviews from "@/components/Reviews";
import VideoLibrary from "@/components/VideoLibrary";
import WorkingHours from "@/components/WorkingHours";

// Section order follows the current homepage; "Meet the Doctor" sits between Services and Conditions as requested.
export default function Home() {
  return (
    <>
      <Hero />
      <OurServices />
      <MeetTheDoctor />
      <ConditionsWeTreat />
      <WorkingHours />
      <VideoLibrary />
      <Gallery />
      <Certifications />
      <Clinics />
      <Reviews />
      <PatientQuestions />
    </>
  );
}
