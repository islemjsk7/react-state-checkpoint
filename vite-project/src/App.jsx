import React, { Component } from "react";
import Pic from "./assets/islem.png";

class App extends Component {
  constructor() {
    super();

    this.state = {
      Person: {
        fullName: "Islam Lalaoui",
        bio: "Frontend Developer passionné par React et le design moderne.",
        imgSrc: Pic,
        profession: "Frontend Developer",
      },

      shows: false,

      timeSinceMount: 0,
    };
  }

  componentDidMount() {
    this.interval = setInterval(() => {
      this.setState({
        timeSinceMount: this.state.timeSinceMount + 1,
      });
    }, 1000);
  }

  componentWillUnmount() {
    clearInterval(this.interval);
  }

  toggleShow = () => {
    this.setState({
      shows: !this.state.shows,
    });
  };

  render() {
    return (
      <div
        style={{
          backgroundColor: "#0f172a",
          minHeight: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          flexDirection: "column",
          color: "white",
          fontFamily: "Arial",
        }}
      >
        <h1>React Class Component Checkpoint</h1>

        <button
          onClick={this.toggleShow}
          style={{
            padding: "12px 25px",
            border: "none",
            borderRadius: "10px",
            backgroundColor: "#3b82f6",
            color: "white",
            cursor: "pointer",
            marginBottom: "20px",
            fontSize: "16px",
          }}
        >
          {this.state.shows ? "Hide Profile" : "Show Profile"}
        </button>

        {this.state.shows && (
          <div
            style={{
              backgroundColor: "#1e293b",
              padding: "25px",
              borderRadius: "20px",
              width: "350px",
              textAlign: "center",
              boxShadow: "0px 0px 15px rgba(0,0,0,0.5)",
            }}
          >
            <img
              src={this.state.Person.imgSrc}
              alt="profile"
              style={{
                width: "150px",
                height: "150px",
                borderRadius: "50%",
                objectFit: "cover",
                marginBottom: "15px",
              }}
            />

            <h2>{this.state.Person.fullName}</h2>

            <p>{this.state.Person.bio}</p>

            <h3 style={{ color: "#38bdf8" }}>
              {this.state.Person.profession}
            </h3>
          </div>
        )}

        <p style={{ marginTop: "20px", fontSize: "18px" }}>
          Component mounted since :
          {this.state.timeSinceMount} seconds
        </p>
      </div>
    );
  }
}

export default App;