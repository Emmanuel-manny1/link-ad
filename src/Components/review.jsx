import { ReviewCard } from "./review-cards";

export const Review = () => {
  return (
    <section className="our-clients">
      <h3>Our clients love us</h3>
      <div className="client-container">
        <div className="h1">
          <h1>What They Have To Say About Us</h1>
        </div>
        <div className="reviews">
          <ReviewCard
            profpic={"/images/AD-photos/Ellipse-51.png"}
            rating={"/images/AD-photos/rating.png"}
            description={
              "Adlink has helped me boost my company’s visibility by almost 200% in the last months"
            }
          />

          <ReviewCard
            profpic={"/images/AD-photos/Ellipse-51.png"}
            rating={"/images/AD-photos/rating.png"}
            description={
              "Adlink has helped me boost my company’s visibility by almost 200% in the last months"
            }
          />

          <ReviewCard
            profpic={"/images/AD-photos/Ellipse-51.png"}
            rating={"/images/AD-photos/rating.png"}
            description={
              "Adlink has helped me boost my company’s visibility by almost 200% in the last months"
            }
          />

          <ReviewCard
            profpic={"/images/AD-photos/Ellipse-51.png"}
            rating={"/images/AD-photos/rating.png"}
            description={
              "Adlink has helped me boost my company’s visibility by almost 200% in the last months"
            }
          />

        </div>
      </div>
    </section>
  );
};
