import { useEffect, useState } from "react";
import FlashSale from "./FlashSale";

const TestUseEffect = () => {
  const [show, setShow] = useState(true);
  useEffect(() => {
    console.log("1");
  });
  useEffect(() => {
    console.log("2");
    return () => console.log("Unmounting2");
  }, [show]);
  useEffect(() => {
    console.log("3");
    return () => console.log("Unmounting3");
  }, []);

  return (
    <>
      <button onClick={() => setShow((prev) => !prev)}>
        {show ? "Hide" : "Show"}
      </button>
      {show && <FlashSale />}

      {/* <h2>fdf</h2> */}
    </>
  );
};
export default TestUseEffect;
