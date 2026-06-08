import { VisibleCards } from "./visible.cards"
export const Visible = () => {
return (
    <section className="flex items-center">
        <div className="flex items-center p-5 gap-7 space-x-6">
         <VisibleCards img={"/images/line-chart.png"} title={"Monthly Reach"} description={"1.2m+"} />
         <VisibleCards img={"/images/traffic.png"} title={"Daily Traffic"} description={"85k+"} />
         <VisibleCards img={"/images/Eye.png"} title={"Peak Visibility"} description={"6am-11PM"}/>
         <VisibleCards img={"/images/book.png"} title={"Availability"} description={"Available"} />
        </div>
    </section>
)




}