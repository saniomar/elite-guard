import React from "react";
import HeroSection from "../components/HeroSection";
import HomeAbout from "../components/HomeAbout";
import WhatWeCanDo from "../components/WhatWeCanDo";
import ServiceSection from "../components/ServiceSection";
import ProjectSection from "../components/ProjectSection";
import BrandCarousel from "../components/BrandCarousel"
import FilmCalculator from "../components/FilmCalculator";
import ContactSection from "../components/ContactSection";
import HomeBlog from "../components/HomeBlog";
import Reviews from "../components/reviews";

const Home = () => {
  return (
    <>
      <HeroSection />
      <HomeAbout />
      <ServiceSection />
      <WhatWeCanDo />
      <ProjectSection/>
      <BrandCarousel/>
      <FilmCalculator/>
      <ContactSection/>
      <Reviews />
      <HomeBlog />
    </>
  );
};

export default Home;
