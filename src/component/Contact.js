import React from "react";

export default class Contact extends React.Component {
  render() {
    return (
      <div
        style={{
          width: "100%",
          backgroundColor: "#f9f9f9",
          padding: "4rem 1rem",
          textAlign: "center",
        }}
      >
        <h1
          style={{
            fontSize: "2.5rem",
            fontWeight: "600",
            color: "#555",
            marginBottom: "0.5rem",
          }}
        >
          Have Question In Mind?
        </h1>

        <h1
          style={{
            fontSize: "2.5rem",
            fontWeight: "600",
            color: "#555",
            marginBottom: "2.5rem",
          }}
        >
          Let Us Help You
        </h1>

        {/* Input + Button pill */}
        <div
          style={{
            maxWidth: "520px",
            margin: "0 auto",
            backgroundColor: "#ffffff",
            borderRadius: "50px",
            display: "flex",
            alignItems: "center",
            padding: "0.5rem",
          }}
        >
          <input
            type="text"
            placeholder="yourmail@gmail.com"
            style={{
              flex: 1,
              border: "none",
              outline: "none",
              padding: "0.8rem 1.2rem",
              fontSize: "1rem",
              borderRadius: "50px",
            }}
          />

          <button
            className="secondary-button"
            style={{
              borderRadius: "40px",
              padding: "0.7rem 1.6rem",
              color:"white",
              backgroundColor: "rgb(255 91 91)",
              fontWeight: "500",
              marginLeft: "0.5rem",
            }}
          >
            Submit
          </button>
        </div>
      </div>
    );
  }
}
