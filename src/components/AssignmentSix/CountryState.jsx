import { useState } from "react";

const CountryState = () => {
  const countriesWithStates = {
    India: [
      "Telangana",
      "Maharashtra",
      "Karnataka",
      "Tamil Nadu",
      "West Bengal",
    ],
    USA: ["California", "Texas", "New York", "Florida", "Illinois"],
    Australia: [
      "New South Wales",
      "Victoria",
      "Queensland",
      "Western Australia",
      "South Australia",
    ],
  };

  const [selectedCountry, setSelectedCountry] = useState("");
  const [selectedState, setSelectedState] = useState("");
  const [statesList, setStatesList] = useState([]);

  const handleCountryChange = (e) => {
    console.log(e.target.value, ":Country");

    setSelectedCountry(e.target.value);
    console.log(countriesWithStates[e.target.value]);
    const states = countriesWithStates[e.target.value];
    if (states) {
      setStatesList(states);
    } else {
      setStatesList([]);
      setSelectedState("");
    }
  };

  const handleStateChange = (e) => {
    console.log(e.target.value, ":State");
    setSelectedState(e.target.value);
  };
  console.log(selectedCountry, selectedState);
  return (
    <>
      <h1>Country & State Selector</h1>
      <div>
        <label> Country : </label>
        <select onChange={handleCountryChange}>
          <option value="">Select Country</option>
          {Object.keys(countriesWithStates)?.map((country) => (
            <option key={country} value={country}>
              {country}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label> State : </label>
        <select disabled={!selectedCountry} onChange={handleStateChange}>
          <option value="">
            {selectedCountry ? "Select State" : "Select Country First"}
          </option>
          {statesList?.map((state) => (
            <option key={state} value={state}>
              {state}
            </option>
          ))}
        </select>
        <p>
          {selectedCountry && `Selected: ${selectedCountry} `}
          {selectedState && `- ${selectedState}`}
        </p>
      </div>
    </>
  );
};
export default CountryState;
