import React from "react";

const RandomValue = () => {
  // Generate random number between 1 and 6
  const randomNumber = Math.floor(Math.random() * 6) + 1;

  return (
    <div>
      random value between 1 and 9 =&gt; {randomNumber}
    </div>
  );
};

export default RandomValue;