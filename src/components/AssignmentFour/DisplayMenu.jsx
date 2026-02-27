const DispalyMenu = () => {
  const menuList = [
    {
      id: 1,
      name: "Vegetables",
      items: ["Onion", "Carrot", "Beans"],
    },
    {
      id: 2,
      name: "Fruits",
      items: ["Apple", "Orange"],
    },
  ];
  const handleMenuClick = (menuName) => {
    console.log("Menu Clicked: ", menuName);
  };
  const handleItemClick = (menuName, item) => {
    console.log(`Menu: ${menuName} | Item: ${item}`);
  };
  return (
    <>
      {menuList.map((menu) => (
        <div key={menu.id} style={{ borderBottom: "1px solid gray" }}>
          <button
            style={{ margin: "10px" }}
            onClick={() => handleMenuClick(menu.name)}
          >
            {menu.name}
          </button>
          <div>
            {menu.items.map((item) => (
              <button
                key={item}
                style={{ marginRight: "10px", marginBottom: "10px" }}
                onClick={() => handleItemClick(menu.name, item)}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      ))}
    </>
  );
};
export default DispalyMenu;
