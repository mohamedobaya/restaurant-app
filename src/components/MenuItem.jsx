import React from "react";
import { getImgSrc } from "../utils/helperFunctions";
import AddCartBtn from "./AddCartBtn";

export default function MenuItem(props) {
  const { item, handleAddToCart } = props;
  let iconSrc = getImgSrc(item.name);

  return (
    <div className="card bg-base-300 card-sm shadow-sm my-5">
      <div className="grid grid-cols-3 items-center">
        <img src={iconSrc} className="size-20 ml-5 my-5" />
        <div className="card-body grid grid-cols-2 my-5">
          <div className="description flex items-center">
            <div className="card-title font-bold">
              {item.size} {item.name}
            </div>
          </div>
          <div className="card-title font-normal ml-5">{item.price}$</div>
        </div>
        <AddCartBtn
          id={item.id}
          isAdded={item.isAdded}
          handleAddToCart={handleAddToCart}
        />
      </div>
    </div>
  );
}
