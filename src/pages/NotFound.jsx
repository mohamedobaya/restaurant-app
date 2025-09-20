import React from "react";
import img404 from "../assets/images/404.png";

export default function NotFound() {
  return (
    <div className="m-10 my-36 text-5xl flex items-center justify-around">
      <div>404 - Page NotFound</div>
      <img src={img404} className="size-80" alt="" />
    </div>
  );
}
