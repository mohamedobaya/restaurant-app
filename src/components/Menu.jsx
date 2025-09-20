import React from "react";
import MenuItem from "../components/MenuItem";

export default function Menu(props) {
  const { menuData, handleAddToCart } = props;
  return (
    <div className="grid grid-cols-2 gap-5">
      {menuData.map((item) => (
        <MenuItem key={item.id} item={item} handleAddToCart={handleAddToCart} />
      ))}
    </div>
  );
}
