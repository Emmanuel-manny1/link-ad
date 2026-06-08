export const WhatWeDoCard = ({img, title, description}) => {
    return (
        <div className="cards" box-shadow>
           <img src={img} alt="" />
           <h3 className="what-h3">{title}</h3>
           <p className="what-p">{description}</p>
        </div>

    )
}


 