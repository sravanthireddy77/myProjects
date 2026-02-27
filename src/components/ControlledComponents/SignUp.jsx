import { useReducer } from "react";

const initialState = {
  firstName: "",
  lastName: "",
  email: "",
};
const reducer = (state, action) => {
  switch (action.type) {
    case "ChangeFirstName":
      return { ...state, firstName: action.payload };
    case "ChangeLastName":
      return { ...state, lastName: action.payload };
    case "ChangeEmail":
      return { ...state, email: action.payload };
    default:
      return state;
  }
};
const SignUp = () => {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <>
      <h1>Signup Form</h1>
      <form>
        <div>
          <label>First Name: </label>
          <input
            type="text"
            value={state.firstName}
            onChange={(e) =>
              dispatch({ type: "ChangeFirstName", payload: e.target.value })
            }
          />
        </div>
        <div>
          <label>Last Name: </label>
          <input
            type="text"
            value={state.lastName}
            onChange={(e) =>
              dispatch({ type: "ChangeLastName", payload: e.target.value })
            }
          />
        </div>
        <div>
          <label>Email: </label>
          <input
            type="email"
            value={state.email}
            onChange={(e) =>
              dispatch({ type: "ChangeEmail", payload: e.target.value })
            }
          />
        </div>
        <button>Submit</button>
        <div>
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
        </div>
      </form>
    </>
  );
};
export default SignUp;
