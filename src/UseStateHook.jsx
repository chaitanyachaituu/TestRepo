import React, { useState } from 'react';

function UseStateHook() {
  const [name, setName] = useState('');
  const [age, setAge] = useState(0);
  const [isEmployed, setIsEmployed] = useState(false);

  const toggleEmployeeStatus = () => {
    setIsEmployed((prevIsEmployed) => !prevIsEmployed);
  };

  const incrementAge = () => {
    setAge((prevAge) => prevAge + 1);
  };

  const updateName = () => {
    setName('Chaitanya 💕');
  };

  return (
    <div>
      <p>Name: {name}</p>
      <button onClick={updateName}>Do You Want to Set Name 😁</button>

      <p>Age: {age}</p>
      <button onClick={incrementAge}>Do You Want to Get Age 😁</button>

      <p>isEmployed: {isEmployed ? 'Yes' : 'No'}</p>
      <button onClick={toggleEmployeeStatus}>Do You Want to Get the Status 😁</button>
    </div>
  );
}

export default UseStateHook;
