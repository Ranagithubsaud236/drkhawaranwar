import type { Metadata } from "next";
import AboutDoctor from "@/components/AboutDoctor";
import MissionVision from "@/components/MissionVision";
import PageBanner from "@/components/PageBanner";

export const metadata: Metadata = {
  title: "About Us - Dr. Khawar Anwar, Neurosurgeon Lahore",
  description:
    "Meet Dr. Khawar Anwar, MBBS, MS Neurosurgery, FACS (USA), FISR: Consultant Neurosurgeon & Spine Surgeon in Lahore with over 14 years of experience in advanced brain and complex spine surgery.",
};

export default function AboutPage() {
  return (
    <>
      <PageBanner title="About Us" />
      <AboutDoctor />
      <MissionVision />
    </>
  );
}
