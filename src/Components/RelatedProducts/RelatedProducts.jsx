import React, { useContext } from "react";
import "./RelatedProducts.css";
import { ShopContext } from "../../Context/ShopContext";
import Item from "../Item/Item";

const RelatedProducts = ({ category }) => {
  const { all_product } = useContext(ShopContext); // Now `all_product` is accessible

  return (
    <div className="relatedproducts">
    
      <h1>Related Products</h1>
      <hr />
      <div className="relatedproducts-item">
        {all_product
          .filter((item) => item.category === category) // Filter products by category
          .map((item) => (
            <Item
              key={item.id}
              id={item.id}
              name={item.name}
              image={item.image}
              new_price={item.new_price}
              old_price={item.old_price}
            />
          ))}

        {/* {all_product.map((item) => {
          if (item.category === category) {
            return (
              <Item
                key={item.id}
                id={item.id}
                name={item.name}
                image={item.image}
                new_price={item.new_price}
                old_price={item.old_price}
              />
            );
          }
          return null; // Agar condition match nahi hoti to null return karna padega
        })} */}
      </div>
    </div>
  );
};

export default RelatedProducts;
