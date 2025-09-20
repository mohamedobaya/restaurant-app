import React, { useState } from "react";

export default function Game() {
  const data = [
    ["Egypt", "Cairo"],
    ["France", "Paris"],
    ["UK", "London"],
  ];

  const [noOfChoosenItems, setNoOfChoosenItems] = useState(0);
  const [choosenData, setChoosenData] = useState([]);
  const [spreadedData, setSpreadedData] = useState(
    data
      .flat()
      .sort(() => Math.random() - 0.5)
      .map((elm) => ({ name: elm, isChoosen: false }))
  );

  const handleChoose = (elm) => {
    // clone
    let newData = [...spreadedData];
    let newChoosenData = choosenData;
    // edit
    // newData = newData.map((e) => {
    //   if (elm.name === e.name && newNumberOfItems < 2) {
    //     if (e.isChoosen) --newNumberOfItems;
    //     else ++newNumberOfItems;

    //     return { ...e, isChoosen: !e.isChoosen };
    //   } else return e;
    // });
    newData = newData.map((e) =>
      e.name === elm.name ? { ...e, isChoosen: !e.isChoosen } : e
    );
    newChoosenData = newData.filter((elm) => elm.isChoosen);
    console.log(newChoosenData);
    let newNumberOfItems = newChoosenData.length;
    if (newNumberOfItems <= 2) {
      console.log(newNumberOfItems);
      for (let i = 0; i < data.length; i++) {}
    }

    // update
    setSpreadedData(newData);
    setNoOfChoosenItems(newNumberOfItems);
    // console.log(newNumberOfItems);
  };

  return (
    <div>
      {spreadedData.map((elm) => (
        <div
          key={elm.name}
          className={`btn m-5 ${elm.isChoosen ? "bg-accent" : ""}`}
          onClick={() => handleChoose(elm)}
        >
          {elm.name}
        </div>
      ))}
    </div>
  );
}
