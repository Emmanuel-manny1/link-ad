import { CampaignSetup } from "./campaign-setup";
import { Stepper } from "./stepper";
export const Campaign = () => {
  return (
    <>
      <div className="flex justify-between items-center p-7 pl-15">
        <p>
          Explore &gt; Lagos &gt; Victoria Island LED Billboard &gt; Booking
          Setup{" "}
        </p>
      </div>
      <div className="flex flex-col ml-5 pl-5 space-y-2">
        <h1 className="font-bold text-2xl">Setup Your Campaign</h1>
        <p className="text-xs">
          Choose your campaign duration, upload creatives, and configure
          billboard preference
        </p>
      </div>

      <div>
        <Stepper currentStep={1} />
      </div>
      <div>
        <CampaignSetup />
      </div>
    </>
  );
};
