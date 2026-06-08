export const WhyYouNeedUsCard = ({img, title, description}) => {
  return (
    <div className="page4-cards">
      <img  src={img} alt="" />
      <h3 className="why-h3">{title}</h3>
      <p className="whyp">{description}</p>
    </div>
  );
};
