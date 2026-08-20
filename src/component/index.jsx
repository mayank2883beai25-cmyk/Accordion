import React, { useState } from "react";
import accordionData from "./data";
import "./style.css";

function Accordion() {
  const [selected, setSelected] = useState(null);

  const handleClick = (id) => {
    setSelected(selected === id ? null : id);
  };

  return (
    <div className="accordion">
      <h1>Accordion</h1>

      {accordionData.map((data) => (
        <div key={data.id}>
          <div onClick={() => handleClick(data.id)}>
            <h3>{data.question}</h3>
            <span>+</span>
          </div>

          <div>
            {selected === data.id ? (
              <div>{data.answer}</div>
            ) : null}
          </div>
        </div>
      ))}
    </div>
  );
}

export default Accordion;