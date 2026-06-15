import { RoleCards } from "./role-cards";
export const Role = () => {
  return (
    <section className="role-section">
      <div className="role-text">
        <h1>Choose A Role To Continue</h1>
        <p>
          choose a role to start exploring different options made just for you
        </p>
      </div>
      <div className="role-cards-container">
        <RoleCards
          title={"Advertisers"}
          description={"Find the best ad placement suitable for your campaign."}
          img={"/images/ph-person.png"}
        />
        <RoleCards
          title={"Space Owners"}
          description={"Connect with advertisers actively looking for spaces like yours."}
          img={"/images/ph-person.png"}
        />
      </div>
    </section>
  );
};
