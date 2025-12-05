import React from "react";
import "./Popular.css";
import data_product from "../../data/data";
import Item from "../Item/Item";

function Popular() {
  return (
    <div className="popular">
      <h1>PUPULAR IN USA</h1>
      <hr />
      <div className="popular-item">
        {data_product.map((item, i) => {
          return <Item key={i} id={item.id} item={item} />;
        })}
      </div>
    </div>
  );
}

export default Popular;
