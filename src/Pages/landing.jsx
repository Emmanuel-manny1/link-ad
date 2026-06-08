import {Header} from "../Components/header"
import { Hero } from "../Components/hero";
import { WhatWeDo } from "../Components/WhatWeDo";
import {Billboard} from "../Components/billboard"
import { WhyYouNeedUs } from "../Components/WhyYouNeedUs";
import { Connect } from "../Components/connect";
import { Accordion } from "../Components/accordion"
import { Banner } from "../Components/banner";
import { Review } from "../Components/review";
import { Footer } from "../Components/footer";

export const Landing = () => {
    
    return (
         <div>
         <Header />
         <Hero />
         <WhatWeDo />
         <Billboard />
         <WhyYouNeedUs />
         <Connect />
         <Accordion />
         <Banner />
         <Review />
         <Footer />
         </div>

    )
}