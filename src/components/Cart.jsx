import CartItem from "./CartItem";

export default function Cart(props) {
  const {
    data,
    totalPrice,
    noOfItems,
    handleReset,
    handleIncrement,
    handleDecrement,
    handleRemoveItem,
  } = props;

  return (
    <>
      {(noOfItems > 0 && (
        <div className="m-6 justify-center items-center">
          <div className="grid  grid-cols-1 md:grid-cols-3">
            {data.map((item) => (
              <CartItem
                key={item.id}
                id={item.id}
                item={item}
                handleIncrement={handleIncrement}
                handleDecrement={handleDecrement}
                handleRemoveItem={handleRemoveItem}
              />
            ))}
          </div>

          <div className="cart-footer flex justify-end items-center">
            <div className="total-order my-5">
              <div className="bg-base-content text-base-100 rounded px-1.5 py-0.5 text-lg">
                Total Order Price: {totalPrice}$
              </div>
            </div>
            <div className="btns ml-5">
              <button
                className="btn btn-error text-base-100"
                onClick={handleReset}
              >
                Reset Order
              </button>
            </div>
          </div>
        </div>
      )) || (
        <div className="card w-3xl mx-auto my-10 bg-sky-500/75 shadow-sm m-5 p-5 text-3xl text-base-100 text-center">
          Your cart is empty !
        </div>
      )}
    </>
  );
}
