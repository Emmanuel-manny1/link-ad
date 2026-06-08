import { AboutCards } from "./about-cards"
export const About = () => {
    return (
<section className="flex items-center px-[40px] gap-5"  >
    <AboutCards title={"Active Campaigns"} img={"/images/speaker.png"} text={18} description={"4 closing this week"} />
    <AboutCards title={"Pending Requests"} img={"/images/time.png"} text={5} description={"2 awaiting response"}/>
    <AboutCards title={"Estimated Reach"} img={"/images/chart.png"} text={'400k'} description={"across active campaigns"} />
    <AboutCards title={"Saved Listings"} img={"/images/bookmark.png"} text={7} description={"6 added this week"}/>
</section>
    )
}