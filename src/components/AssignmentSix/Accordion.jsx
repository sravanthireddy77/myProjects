import { useState } from "react";
import "./Accordion.css";
const Accordion = () => {
  const [active, setActive] = useState(null);
  const handleAccordionClick = (sectionIndex) => {
    setActive(active === sectionIndex ? null : sectionIndex);
  };
  return (
    <>
      {[...Array(3)].map((section, index) => {
        return (
          <div className="accordionContainer">
            <div
              className="accordionHeader"
              onClick={() => handleAccordionClick(index + 1)}
            >
              Section {index + 1}
              <br />
            </div>
            {active === index + 1 && (
              <div className="accordionContent">
                This is the content of Section {index + 1}
              </div>
            )}
          </div>
        );
      })}
    </>
  );
};
export default Accordion;
