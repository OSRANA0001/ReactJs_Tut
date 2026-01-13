import { useState } from "react";

function Day13() {
  let [cardStyle, setCardStyle] = useState({
    width: "250px",
    border: "1px solid blue",
    boxShadow: "1px 1px 1px 1px gray",
    padding: "3px",
    margin: "2px",
    
  });

  let updateTheme = (changeWidth) => {
    setCardStyle({ ...cardStyle, width: changeWidth });
  };

  return (
    <>
      <button onClick={() => updateTheme("500px")}>Mega Button</button>
      <button onClick={() => updateTheme("250px")}>Default button</button>
      <div style={{ display: "flex", flexWrap: "wrap" }}>
        <div style={cardStyle}>
          <img
            style={{ width: "200px" }}
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTTAfCVCrRO_KoiHN3rw6W9MMIvu-AGczx9Pw&s"
          />
          <div style={{ padding: "5px" }}>
            <h3>Ramu Don</h3>
            <p>Business Man</p>
          </div>
        </div>

        <div style={cardStyle}>
          <img
            style={{ width: "200px" }}
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTTAfCVCrRO_KoiHN3rw6W9MMIvu-AGczx9Pw&s"
          />
          <div style={{ padding: "5px" }}>
            <h3>Ramu Don</h3>
            <p>Business Man</p>
          </div>
        </div>

        <div style={cardStyle}>
          <img
            style={{ width: "200px" }}
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTTAfCVCrRO_KoiHN3rw6W9MMIvu-AGczx9Pw&s"
          />
          <div style={{ padding: "5px" }}>
            <h3>Ramu Don</h3>
            <p>Business Man</p>
          </div>
        </div>

        <div style={cardStyle}>
          <img
            style={{ width: "200px" }}
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTTAfCVCrRO_KoiHN3rw6W9MMIvu-AGczx9Pw&s"
          />
          <div style={{ padding: "5px" }}>
            <h3>Ramu Don</h3>
            <p>Business Man</p>
          </div>
        </div>
      </div>
    </>
  );
}

export default Day13;
