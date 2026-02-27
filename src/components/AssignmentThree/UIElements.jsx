export const UIElements = () => {
  const handleChange = (e) => {
    console.log(e.target.value);
  };
  const handleClick = (e) => {
    e.target.checked ? console.log(e.target.value) : null;
  };
  return (
    <>
      <h2>Events</h2>
      <h3>Dropdown</h3>
      <select name="cars" id="cars" onChange={handleChange}>
        <option value="volvo">Volvo</option>
        <option value="saab">Saab</option>
        <option value="mercedes">Mercedes</option>
        <option value="audi">Audi</option>
      </select>

      <h3>Checkbox</h3>
      <input
        type="checkbox"
        value="B.Tech"
        name="b.tech"
        onClick={handleClick}
      />
      <label htmlFor="b.tech">B.Tech</label>
      <input
        type="checkbox"
        value="M.Tech"
        name="m.tech"
        onClick={handleClick}
      />
      <label htmlFor="m.tech">M.Tech</label>
    </>
  );
};
