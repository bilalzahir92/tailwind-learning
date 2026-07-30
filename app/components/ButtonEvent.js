"use client";

export default function ButtonEvent() {

  function handleClick() {
    alert("Button Clicked!");
  }

  return (
    <div>
      <button onClick={handleClick}>
        Click Me
      </button>
    </div>
  );
}