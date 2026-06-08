export const ReviewCard = ({ profpic, rating, description }) => {
  return (
    <div className="review">
      <img src={profpic} alt="" />
      <div className="view">
        <img className="rating-star" src={rating} alt="" />
        <p className="">{description}</p>
      </div>
    </div>
  );
};
