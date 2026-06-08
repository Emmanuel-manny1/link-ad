import { Link } from "react-router-dom";
export const Hero = () => {
  return (
    <div class="section-1">
      <div class="inner-div1">
        <h1 class="outdoor">
          Outdoor <br />
          <span class="advert">Advertisement</span> <br />
          Just Got Better
        </h1>
        <p class="links">
          Link Ads is a platform designed to connect businesses
          <br />
          (customers) with advertising agent who can create,manage,
          <br />
          and optimize ad campaigns on their behalf.
        </p>
        <div class="inner-button">
          <button class="search-button">Search</button>
          <Link to="/roles" class="connect-button">Connect</Link>
        </div>
      </div>
      <img class="img-1" src="/images/AD-photos/Placeholder-Image.png" />
    </div>
  );
};
