import React, { useState } from "react";
import { HiMiniSquares2X2 } from "react-icons/hi2"; // Icon for closed state
import { RiCloseLargeLine } from "react-icons/ri";

const SideBar = ({ onPendingClick, onNewConnectionClick }) => {
  // State to control the visibility of the two buttons
  const [buttonsVisible, setButtonsVisible] = useState(false);

  // Function to toggle button visibility
  const toggleButtons = () => {
    setButtonsVisible(!buttonsVisible);
  };

  return (
    <div
      className="position-fixed bottom-0 end-0 m-4 d-flex flex-column align-items-center"
      style={{ zIndex: 1050 }}
    >
      {/* Main Toggle Button with Dynamic Icon */}
      <button
        className="btn btn-primary rounded-circle p-3 mb-3 shadow-lg"
        style={{
          transition: "transform 0.3s ease-in-out",
        }}
        onClick={toggleButtons}
        onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.1)")}
        onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
      >
        {buttonsVisible ? (
          <RiCloseLargeLine style={{ fontSize: "30px" }} />
        ) : (
          <HiMiniSquares2X2 style={{ fontSize: "30px" }} />
        )}
      </button>

      {/* Conditional Rendering of the Two Buttons */}
      {buttonsVisible && (
        <>
          {/* Pending Requests Button */}
          <button
            className="btn btn-warning rounded-circle p-3 mb-3 shadow-lg"
            style={{
              transition: "transform 0.3s ease-in-out",
            }}
            onClick={onPendingClick}
            onMouseEnter={(e) =>
              (e.currentTarget.style.transform = "scale(1.1)")
            }
            onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
          >
            <i className="bx bx-time" style={{ fontSize: "30px" }}></i>
          </button>

          {/* New Connection Button */}
          <button
            className="btn btn-dark rounded-circle p-3 mb-3 shadow-lg"
            style={{
              transition: "transform 0.3s ease-in-out",
            }}
            onClick={onNewConnectionClick}
            onMouseEnter={(e) =>
              (e.currentTarget.style.transform = "scale(1.1)")
            }
            onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
          >
            <i className="bx bx-user-plus" style={{ fontSize: "30px" }}></i>
          </button>
        </>
      )}
    </div>
  );
};

export default SideBar;
