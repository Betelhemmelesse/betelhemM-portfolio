import React from "react";
import "./MyWork.css";
import theam from "../../assets/theam.png";
import mywork_data from "../../assets/mywork_data";
import arrow from "../../assets/arrow.png";

const MyWork = () => {
  const handleWorkClick = (link) => {
    if (link) {
      window.open(link, "_blank");
    }
  };

  return (
    <div id="work" className="mywork">
      <div className="mywork-title">
        <h1>My Projects</h1>
        <img src={theam} alt="" />
      </div>
      <div className="mywork-container">
        {mywork_data.map((work, index) => {
          return (
            <img
              key={index}
              src={work.w_img}
              onClick={() => handleWorkClick(work.w_link)}
              className={work.w_link ? "clickable-work" : ""}
              alt={work.w_name}
            />
          );
        })}
      </div>
      <div className="mywork-showmore">
        <p>Show More</p>
        <img src={arrow} alt="" />
      </div>
    </div>
  );
};

export default MyWork;
