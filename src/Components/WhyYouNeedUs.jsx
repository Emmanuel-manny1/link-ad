export const WhyYouNeedUs = () => {
  return (
    <section>
      <div className="page-4">
        <h2 class="page4-h2">Why You Need Us</h2>
        <p>Find and book billboard spaces quickly and confidently.</p>
      </div>
      <div className="why-details">
        <WhyYouNeedUsCard
          title={"Connect"}
          description={
            "connect directly with billborad owners,agents and advertisers to streamline communication and close deals faster."
          }
          img={"/images/AD-photos/Frame-53.png"}
        />

        <WhyYouNeedUsCard
          title={"seamless connection"}
          description={
            "Reserve billboardspaces,manage availability and launch campaigns without friction"
          }
          img={"/images/AD-photos/Frame-54.png"}
        />

        <WhyYouNeedUsCard
          title={"Transparency"}
          description={
            "Acess clear pricing,real traffic data, and detailed listing to make confident advertisung decisions."
          }
          img={"/images/AD-photos/frame-55.png"}
        />
      </div>

      <div className="page-4">
        <h2 class="For-h2">For the Agents</h2>
        <p className="note">  Tools to help you source, negotiate, and close billboard deals efficiently.</p>
      </div>
      <div className="why-details">
        <WhyYouNeedUsCard
          title={"Negotiate"}
          description={
            "Access pricing,availability,and key details to negotiate better terms with confidence and clarity."
          }
          img={"/images/AD-photos/frame-56.png"}
        />

        <WhyYouNeedUsCard
          title={"Source Deals"}
          description={
            "Discover available billboard spaces and match them with advertiser demand to create new deal opportunities."
          }
          img={"/images/AD-photos/Frame-54-4.png"}
          
        />

        <WhyYouNeedUsCard
          title={"Close And Earn"}
          description={
            "Face a lot of difficultied when looking for suitable clients."
          }
          img={"/images/AD-photos/Frame-54-4.png"}
        />
      </div>
    </section>
  );
};

const WhyYouNeedUsCard = ({ img, title, description }) => {
  return (
    <div className="page4-cards pics">
      <img src={img} alt="" />
      <h3 className="why-h3">{title}</h3>
      <p className="whyp">{description}</p>
    </div>
  );
};
