export const Traffic = () => {
  return (
    <section className="py-10 px-8 mb-10">
      <div className="flex gap-15 ml-8">
        <div className="">
          <h3 className="font-medium text-base pb-3">Traffic by Days</h3>
          <img src="/images/Chart-motion.png" />
        </div>
        <div>
          <h3 className="font-medium text-base pb-3">Traffic by Day Period</h3>
          <div className="flex mt-10 gap-10">
            <img src="/images/Donut-Chart.png" />

            <div className="w-full space-y-2">
              <div className="flex justify-between mt-5 gap-7 w-full">
                <span>• Night-time</span>
                <span>75.1%</span>
              </div>
              <div className="flex justify-between w-full">
                <span>• Daytime</span>
                <span>24.9%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
