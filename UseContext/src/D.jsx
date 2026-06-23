import React from "react";
import C from "./C";
import { useContext } from "react";
import { MyStore } from "./App";

const D = () => {
  const Value = useContext(MyStore);
  console.log(Value);
  return (
    <div>
      <h1>D {Value.data}</h1>
    </div>
  );
};

export default D;
