import React from "react";
import CustumerReviews from "./sections/CustumerReviews";
import Footer from "./sections/Footer";
import { Hero } from "./sections/Hero";
import { PopularProduct } from "./sections/PopularProduct";
import Services from "./sections/Services";
import Specialoffer from "./sections/Specialoffer";
import SuperQuality from "./sections/SuperQuality";
import Subscribe from "./sections/Subscribe";
import Navbar from "./components/Navbar";
import { arrowRight } from "./assets/icons";




const App = ()=>{
  return(
  <main className="relative">
    <Navbar/>
    <section className="xl:padding-l wide:padding-r padding-b" >
      <Hero/>
    </section>
    <section className="padding">
      <PopularProduct/>
    </section>
    <section className="padding">
      <SuperQuality/>
    </section>
    <section className="padding-x py-10">
     <Services/>
    </section>
    <section className="padding">
     <Specialoffer/>
    </section>
    <section className="bg-page-blue padding">
    <CustumerReviews/>
    </section>
    <section className="padding-x sm:py-32 py-16 w-full">
     <Subscribe/>
    </section>
    <section className="padding-x padding-t pb-8 bg-black">
      <Footer/>
    </section>
  </main>
  )
}

export default App;