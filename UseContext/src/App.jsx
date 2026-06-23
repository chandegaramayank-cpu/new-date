import React from "react";
import A from "./A";
import { createContext } from "react";

export const MyStore = createContext();

const App = () => {
  const Data = "Easyskill";
  return (
    <div>
      App
      <MyStore.Provider value={{ data: Data }}>
        <A />
      </MyStore.Provider>
    </div>
  );
};

export default App;
