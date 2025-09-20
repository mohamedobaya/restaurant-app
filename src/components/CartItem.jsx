import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMinus, faPlus, faTrash } from "@fortawesome/free-solid-svg-icons";
import { getImgSrc } from "../utils/helperFunctions";

export default function CartItem(props) {
  let imgSrc = getImgSrc(props.item.name);

  return (
    <div className="card bg-sky-500/75 shadow-sm m-5">
      <button
        className="btn btn-error text-base-100 rounded-full m-5 size-10 ml-auto"
        onClick={() => {
          props.handleRemoveItem(props.id);
        }}
      >
        <FontAwesomeIcon icon={faTrash} />
      </button>
      <figure>
        <img className="size-48 my-2" src={imgSrc} alt={props.name} />
      </figure>
      <div className="card-body">
        <h2 className="card-title">
          {props.item.size} {props.item.name}
        </h2>
        <div className="card-actions flex justify-between items-center md:col">
          <div className="bg-base-100 rounded px-1.5 py-0.5 w-10 text-center text-lg">
            {props.item.count}
          </div>
          <div className="bg-base  rounded px-1.5 py-0.5 w-10 text-center text-lg">
            {props.item.count * props.item.price}$
          </div>
          <div className="btns flex justify-between">
            <button
              className="btn btn-error mx-1 text-base-100"
              onClick={() => {
                props.handleDecrement(props.id);
              }}
            >
              <FontAwesomeIcon icon={faMinus} />
            </button>
            <button
              className="btn btn-accent text-base-100"
              onClick={() => {
                props.handleIncrement(props.id);
              }}
            >
              <FontAwesomeIcon icon={faPlus} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
