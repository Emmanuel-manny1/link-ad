import { WhatWeDoCard } from "./WhatWeDo-Cards";

export const WhatWeDo = () => {
  return (
    <section>
      <div class="what">
        <h2>What We Do</h2>
      </div>
      <div className="what-grid">
        <WhatWeDoCard
          title={"Seamless Connection"}
          description={
            "Reserve billboard spaces, manage  availability, and launch campagins without friction."
          }
          img={"/images/AD-photos/image-1.png"}
        />
        <WhatWeDoCard
          title={"Transparency"}
          description={
            " Access clear pricing, real traffic data and full listing details before making any booking decisions."
          }
          img={"/images/AD-photos/Frame-2.png"}
        />
        <WhatWeDoCard
          title={"Safety"}
          description={
            " work with verified listing and trusted users to ensure secure,reliable advertising transactions."
          }
          img={"/images/AD-photos/Frame-3.png"}
        />
      </div>
    </section>
  );
};
