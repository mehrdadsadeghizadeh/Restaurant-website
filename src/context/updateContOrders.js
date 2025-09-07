import React, { createContext, useEffect, useState } from "react";

export const ProductContext = createContext();

export const ProductProvider = ({ children }) => {
  const [productCount, setProductCount] = useState(0);

  const updateProductCount = (count) => {
    setProductCount(count);
  };

  useEffect(() => {
    let getAllProduct = localStorage.getItem("cart")
      ? JSON.parse(localStorage.getItem("cart"))
      : 0;
    let getCount = [];
    if (getAllProduct) {
      getAllProduct.map((pro) => {
        getCount.push(pro.count);
      });
    }

    const sumCount = getCount.reduce(
      (accumulator, currentValue) => accumulator + currentValue,
      0
    );
    setProductCount(sumCount);
  });

  return (
    <ProductContext.Provider value={{ productCount, updateProductCount }}>
      {children}
    </ProductContext.Provider>
  );
};

export default { ProductContext, ProductProvider };
