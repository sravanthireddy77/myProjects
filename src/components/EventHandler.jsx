export const EventHandler = () => {
  const handleClick = (e) => {
    console.log(e);
    console.log(e.nativeEvent);
    console.log(navigator.userAgent);
  };
  return <button onClick={handleClick}>ClickMe</button>;
};
