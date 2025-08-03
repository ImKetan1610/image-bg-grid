import React from "react";
// import PropTypes from "prop-types";
import "../admin.css";

const AdminBoxWrapper = ({ children }) => {
  return (
    <div className="adminBox" style={{ position: "relative" }}>
      {/* Background row */}
      <div
        className="row"
        style={{
          position: "absolute",
          top: "10%",
          left: "10%",
          zIndex: 0,
          overflow: "hidden",
        }}
      >
        <div className="column">
          <img
            src="https://www.w3schools.com/w3images/wedding.jpg"
            style={{ width: "100%" }}
          />
          <img
            src="https://www.w3schools.com/w3images/rocks.jpg"
            style={{ width: "100%" }}
          />
        </div>
        <div className="column">
          <img
            src="https://www.w3schools.com/w3images/underwater.jpg"
            style={{ width: "100%" }}
          />
          <img
            src="https://www.w3schools.com/w3images/ocean.jpg"
            style={{ width: "100%" }}
          />
          <img
            src="https://www.w3schools.com/w3images/wedding.jpg"
            style={{ width: "100%" }}
          />
        </div>
        <div className="column">
          <img
            src="https://www.w3schools.com/w3images/wedding.jpg"
            style={{ width: "100%" }}
          />
          <img
            src="https://www.w3schools.com/w3images/rocks.jpg"
            style={{ width: "100%" }}
          />
        </div>
        <div className="column">
          <img
            src="https://www.w3schools.com/w3images/underwater.jpg"
            style={{ width: "100%" }}
          />
          <img
            src="https://www.w3schools.com/w3images/ocean.jpg"
            style={{ width: "100%" }}
          />
          <img
            src="https://www.w3schools.com/w3images/wedding.jpg"
            style={{ width: "100%" }}
          />
        </div>
      </div>

      {/* Content */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          top: "10%",
          left: "10%",
          width: "80vw",
          height: "95vh",
          padding: "2rem",
          boxSizing: "border-box",
        }}
      >
        {children}
      </div>
    </div>
  );
};

// AdminBoxWrapper.propTypes = {
//   children: PropTypes.node.isRequired,
// };

export default AdminBoxWrapper;
