import { useState } from "react";
import { listings } from "../constants";
import { PanelLeft } from "lucide-react";
import { ListCards } from "./listing-cards";
import { Link } from "react-router-dom";
import { billings } from "../constant";
export const ExploreBoard = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const navItems = [
    { name: "Dashboard", path: "/dashboard" },
    { name: "Explore billboards", path: "/explore-billboard" },
    { name: "Campaigns", path: "/campaign-detail" },
    { name: "Saved Listings", path: "/save-listing" },
    { name: "Settings" },
    { name: "Messages", path: "/message" },
  ];
  return (
    <section className="flex">
      {/* {main-content} */}

      <main className="flex-1">
        {/* <header className="bg-white flex items-center justify-between pt-[8px] h-15 pb-[20px] ">
          <button
            className="w-5 flex flex-col gap-1 cursor-pointer lg:hidden"
            onClick={() => setSidebarOpen(true)}
          >
           <PanelLeft className="ml-2" />
          </button>
          <h1 className="text-2xl font-medium ml-[20px]">Dashboard</h1>
          <div className="flex">
            <div className="flex max-w-[100%] h-10 gap-5  mr-[20px] items-center">
              <img
                className="w-8 h-8 cursor-pointer"
                src="/images/Component-3.png"
              />
              <img
                className="w-8 h-8 cursor-pointer"
                src="/images/Frame-100.png"
              />
              <img
                className="w-8 h-8 cursor-pointer"
                src="/images/Ellipse-7.png"
              />
            </div>
          </div>
        </header> */}
        <div className="flex justify-between items-center p-7">
          <div>
            <h1 className="font-semibold text-2xl ml-2">Explore Billboards </h1>
            <p className="mt-1 ml-3">
              Find premium outdoor advertising spaces across Lagos.
            </p>
          </div>
          <button className=" font-regular py-1 px-2  cursor-pointer ">
            View All
          </button>
        </div>
        <div>
          <button className="flex items-center gap-2 bg-white px-4 py-2 ml-6 rounded-xl mt-5 cursor-pointer">
            <img src="/images/search.png" />
            <span>Search billboard locations</span>
          </button>
          <div className="space-x-3 pl-7 py-4 ">
            <button className="rounded-2xl bg-[#FF6B2C] px-3 py-1 text-white cursor-pointer">
              Roadside
            </button>
            <button className="rounded-2xl bg-white px-3 py-1 cursor-pointer">
              Building top
            </button>
            <button className="rounded-2xl bg-white px-3 py-1 cursor-pointer">
              Cityside
            </button>
          </div>
        </div>

        <div className="relative px-4 mb-4">
          <img
            className="w-full h-full object-cover"
            src="/images/Featured.png"
          />
          <div className="absolute inset-0 flex flex-col justify-center items-end pr-10 text-white">
            <p>Premium LED Billboard Network</p>
            <p>Reach millions across high traffic commercial districts</p>
            <button className="bg-[#FF6B2C] rounded-md px-3 py-2 cursor-pointer mt-2">
              Search
            </button>
          </div>
        </div>
        <div>
          <div className="grid grid-cols-3 p-10 gap-5">
            {billings.map((item) => (
              <ListCards
                key={item.id}
                img={item.image}
                title={item.title}
                location={item.location}
                price={item.price}
              />
            ))}
          </div>
        </div>
      </main>
    </section>
  );
};
