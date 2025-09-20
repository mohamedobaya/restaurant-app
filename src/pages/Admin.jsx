import React from "react";
import { getImgSrc } from "../utils/helperFunctions";

export default function Admin(props) {
  const { data, categories, isLoading } = props;

  if (isLoading)
    return (
      <div className="flex justify-center h-[80vh]">
        <span className="loading loading-ring loading-xl"></span>
      </div>
    );

  return (
    <div className="m-10">
      <table className="table table-lg">
        <thead>
          <tr>
            <th></th>
            <th>Name</th>
            <th>Size</th>
            <th>Price</th>
            <th>Category</th>
          </tr>
        </thead>
        <tbody>
          {data.map((item) => (
            <tr key={item.id}>
              <td>
                <img src={getImgSrc(item.name)} className="size-6" />
              </td>
              <td>{item.name}</td>
              <td>{item.size}</td>
              <td>{item.price}$</td>
              <td>{categories.find((c) => c.id === item.categoryId).name}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
