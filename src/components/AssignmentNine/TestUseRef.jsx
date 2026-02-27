// const TestUseRef = () => {
//   return <h1>hdjfh</h1>;
// };
// export default TestUseRef;

import { useEffect, useRef, useState } from "react";

const UseRefTest = () => {
  const reviewRef = useRef();
  const topRef = useRef();
  const inputRef = useRef();
  const fileInputRef = useRef();
  const [selectedFile, setSelectedFile] = useState();
  useEffect(() => {
    inputRef.current.focus();
  }, []);
  const handleChange = () => {
    console.log(inputRef.current.value);
  };
  const handleClick = () => {
    fileInputRef.current.click();
  };
  const handleFileOnChange = (e) => {
    console.log(e.target.files[0].name);
    setSelectedFile(e.target.files[0].name);
  };
  return (
    <>
      <input ref={topRef} />
      <input ref={inputRef} onChange={handleChange} />
      <input
        type="file"
        ref={fileInputRef}
        style={{ display: "none" }}
        onChange={handleFileOnChange}
      />
      <button onClick={handleClick}>UploadFile</button>
      {selectedFile}
      <button
        onClick={() => {
          reviewRef.current.scrollIntoView();
        }}
      >
        Goto Reviews
      </button>
      <div style={{ backgroundColor: "yellow", height: "1000px" }}>
        Product Detsils
      </div>
      <div style={{ backgroundColor: "red", height: "1000px" }} ref={reviewRef}>
        reviews
      </div>
      <button
        onClick={() => {
          topRef.current.scrollIntoView();
        }}
      >
        Goto Top
      </button>
    </>
  );
};
export default UseRefTest;
