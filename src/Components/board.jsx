import { listings } from "../constants";
import { BoardCards } from "./board-cards";
export const Board = () => {
  return (
    <section className="mt-6 px-10 pb-10">
      <div className="flex gap-6 pl-8">
        <h3>Recommended Billboard spaces</h3>
        <button className="cursor-pointer">View all</button>
      </div>
      <div className="grid grid-cols-3 p-10 gap-5">
        {listings.map((item) => (
          <BoardCards
            key={item.id}
            img={item.image}
            title={item.title}
            location={item.location}
            price={item.price}
          />
        ))}
      </div>
    </section>
  );
};
