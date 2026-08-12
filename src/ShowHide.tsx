import { useState } from "react";

const TRUNCATE_LENGTH = 36;

const SeeMore = ({ text }: { text: string }) => {
  const [expanded, setExpanded] = useState(false);

  if (text.length <= TRUNCATE_LENGTH) return <>{text}</>;

  return (
    <>
      {expanded ? text : `${text.slice(0, TRUNCATE_LENGTH)}...`}
      <span
        className="see-more"
        onClick={() => setExpanded(!expanded)}
        role="button"
      >
        {expanded ? " See less" : " See more"}
      </span>
    </>
  );
};

export const ShowDetails = () => {

    const [show, setShow] = useState(false);


  return (
    <>
      
<h1>Learn About PPL split!</h1>

      {show && (
      <dl>
        <dt>Push Day:</dt>
        <dd><SeeMore text="You basically train you Chest, Shoulders and Triceps in this day" /></dd>
      
      <dt>Pull Day:</dt>
      <dd><SeeMore text="Here, We train our Back and Biceps" /></dd>
      
      <dt>Leg Day:</dt>
      <dd><SeeMore text="Legs are 50% of the human body, so we should train out legs. Legs mostly consists of Quads, Hams and calves!" /></dd>

      </dl>
      )}
      <button  onClick={()=>setShow(!show)}>{show ? 'Hide Details' : 'Show Details'}</button>

      
    </>
  );
};
