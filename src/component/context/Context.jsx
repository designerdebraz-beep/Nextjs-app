"use client"
import React, { createContext, useState } from 'react';
export const contextProvider = createContext()
const Context = ({children}) => {

    const [data, setData] = useState([])
    console.log(data)
    return (

      <contextProvider.Provider value={{data, setData}}>

        {children}
      </contextProvider.Provider>
    );
};

export default Context;