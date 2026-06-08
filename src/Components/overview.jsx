import { OverviewCards } from "./overview-cards"
export const Overview = () => {
    return (
        <div className="grid grid-cols-2 gap-4">
     <OverviewCards img={"/images/icon.png"} title={"High Traffic Exposure"} description={"Located along a major commercial route."}/>
     <OverviewCards img={"/images/icon.png"} title={"24/7 LED Visibility"} description={"Bright LED display active day and night."} />
     <OverviewCards img={"/images/icon.png"} title={"Premium Audience Reach"} description={"Targets professionals and urban consumer."}/>
     <OverviewCards img={"/images/icon.png"} title={"Strategic Placement"} description={"Located in a prime commercial business."}/>
     </div>
    )
}