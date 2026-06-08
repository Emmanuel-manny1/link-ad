export const Activity = () => {
  return (
    <section className="mb-6 pb-4">
      <div className=" flex justify-between w-full px-5 mb-8">
        <h3 className="font-semibold">Recent Activity</h3>
        <button className="cursor-pointer text-[#FF6B00]">View All</button>
      </div>
      <div className="bg-white space-y-10 mb-10 px-5 pb-10 mx-5 rounded-lg">
        <div className="flex justify-between w-full px-4 pt-3">
          <div className="flex gap-5">
            <img className="w-8 h-8 mt-2" src="/images/notification.png" />
            <span>
              <h4 className="font-medium">Billboard request approve</h4>
              <p className="whitespace-nowrap">Victoria Island LED Billboard</p>
            </span>
          </div>
          <span>2 hours ago</span>
        </div>
             
               <div className="flex justify-between w-full px-4">
          <div className="flex gap-5">
            <img className="w-8 h-8 mt-2" src="/images/notification.png" />
            <span>
              <h4 className="font-medium">Billboard request approve</h4>
              <p className="whitespace-nowrap">Victoria Island LED Billboard</p>
            </span>
          </div>
          <span>2 hours ago</span>
        </div>

          <div className="flex justify-between w-full px-4">
          <div className="flex gap-5">
            <img className="w-8 h-8 mt-2" src="/images/notification.png" />
            <span>
              <h4 className="font-medium">Agent Response</h4>
              <p className="whitespace-nowrap">Agent Sarah replied to your enquiry </p>
            </span>
          </div>
          <span>2 hours ago</span>
        </div>


          <div className="flex justify-between w-full px-4">
          <div className="flex gap-5">
            <img className="w-8 h-8 mt-2" src="/images/notification.png" />
            <span>
              <h4>Campagin Expiring</h4>
              <p className="whitespace-nowrap">Lekki LED campaign ends tomorrow</p>
            </span>
          </div>
          <span>2 hours ago</span>
        </div>
   
     <div className="flex justify-between w-full px-4">
          <div className="flex gap-5">
            <img className="w-8 h-8 mt-2" src="/images/notification.png" />
            <span>
              <h4 className="font-medium">Saved Billboard</h4>
              <p className="whitespace-nowrap">You saved Ikeja Digital Billboard </p>
            </span>
          </div>
          <span>2 hours ago</span>
        </div>
      </div>
    </section>
  );
};
