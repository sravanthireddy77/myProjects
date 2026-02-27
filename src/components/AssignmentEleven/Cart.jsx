import { useReducer } from "react";
import { useParams } from "react-router-dom";
const initialState = {
  cartItems: [
    // Each item in the cart
    // Example:
    // { id: 1, name: "Laptop", price: 50000, quantity: 2 }
    { id: 0, name: "", price: 0, quantity: 0 },
  ],
  cartCount: 0, // total number of items (sum of quantities)
  totalPrice: 0, // optional: sum of all item prices * quantity
};
const reducer = (state, action) => {
  switch (action.type) {
    case "Inc":
      return {
        ...state,
        cartItems: [...state.cartItems, state.cartItems.quantity + 1],
      };
    case "Dec":
      return { ...state, cartCount: state.cartCount - 1 };
    default:
      return state;
  }
};

const Cart = () => {
  const prodDetails = useParams();
  const [state, dispatch] = useReducer(reducer, initialState);
  return (
    <>
      <h1>Cart Items</h1>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          width: "500px",
          justifyContent: "space-between",
        }}
      >
        <p>{prodDetails.name}</p>
        <div>
          <button onClick={() => dispatch({ type: "Inc" })}>+</button>
          {state.cartItems.quantity}
          <button onClick={() => dispatch({ type: "Dec" })}>-</button>
        </div>
      </div>
    </>
  );
};
export default Cart;
