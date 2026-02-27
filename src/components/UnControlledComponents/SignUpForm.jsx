import { createRef, useReducer } from "react";

const SignUpForm = () => {
  const inputFirstNameRef = createRef();
  const inputLastNameRef = createRef();
  const inputEmailRef = createRef();
  const handleFormSubmit = (e) => {
    e.preventDefault();
    // console.log("FirstName: ", inputFirstNameRef.current.value);
    // console.log("LastName: ", inputLastNameRef.current.value);
    // console.log("Email: ", inputEmailRef.current.value);
    const formDetails = {
      firstName: inputFirstNameRef.current.value,
      lasstName: inputLastNameRef.current.value,
      email: inputEmailRef.current.value,
    };
    //send data to API
    console.log(formDetails);
  };

  return (
    <>
      <h1>Signup Form</h1>
      <form>
        <div>
          <label>First Name: </label>
          <input type="text" ref={inputFirstNameRef} />
        </div>
        <div>
          <label>Last Name: </label>
          <input type="text" ref={inputLastNameRef} />
        </div>
        <div>
          <label>Email: </label>
          <input type="email" ref={inputEmailRef} />
        </div>
        <button onClick={handleFormSubmit}>Submit</button>
        {/* <div>
          <h3>Provided Data</h3>
          <div
            style={{
              backgroundColor: "#dedcdc",
              borderRadius: "15px",
              padding: "10px",
            }}
          >
            {Object.entries(state).map(([key, value]) => (
              <p key={key}>
                <b>{key}</b> : {value}
              </p>
            ))}
          </div>
        </div> */}
      </form>
    </>
  );
};
export default SignUpForm;
