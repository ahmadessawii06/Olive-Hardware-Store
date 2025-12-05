import React from "react";
import "./Item.css";

function Item({ item }) {
  return (
    <div className="item">
      <img src={item.image} alt="" />
      <p>{item.name}</p>
      <div className="item-prices">
        <div className="item-price-new">${item.newPrice}</div>
        <div className="item-price-old">${item.oldPrice}</div>
      </div>
    </div>
  );
}

export default Item;
