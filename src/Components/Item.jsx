import PRODUCTS from "../products";
import shoppingCartIcon from '../assets/icon-add-to-cart.svg';
import decrementItemImage from '../assets/icon-decrement-quantity.svg'
import incrementItemImage from '../assets/icon-increment-quantity.svg'


const Item = ( { handleAddItem, handleRemoveItem, cartState } ) => {
  console.log(cartState);
  


  return ( <div>
    {
      PRODUCTS.map((product) => {
        const quantity = cartState[product.id]?.quantity || 0 ;

        return (
        <div key={product.id} className="flex flex-col mb-8">
          <div className="rounded-xl overflow-hidden">
            <img src={product.MobileImage} className="block md:hidden " />
            <img src={product.TabletImage} className="hidden md:block lg:hidden"/>
            <img src={product.DesktopImage}className="hidden lg:block "/>
          </div>
          {
            quantity === 0 ? (
              <button 
                onClick={() => handleAddItem(product)}
                className="bg-[#FFFFFE] border border-[#A99B9B] py-2 px-5 rounded-full mx-auto -translate-y-5">
            <span className="flex gap-3">
              <img src={shoppingCartIcon} />
              <p className="font-semibold ">Add to Cart</p>
            </span>
          </button>
            ) : (
              <div className="bg-[#C83B0E] flex w-[40%] mx-auto justify-between px-4 rounded-full py-2 -translate-y-5 ">
            <button onClick={() => handleRemoveItem(product.id)}>
              <img src={decrementItemImage} />
            </button>
              <p className="text-white"> {quantity} </p>
            <button onClick={() => handleAddItem(product)}>
              <img src={incrementItemImage}/>
            </button>
          </div>
            )
          }
          
          <div>
            <p className="text-gray-500"> {product.subTitle} </p>
            <h3 className="font-semibold text-xl"> {product.title} </h3>
            <p className="text-[#944736] font-semibold text-lg "> {product.price} </p>
          </div>
        </div>
        )
        }
        
      )
    }
  </div> );
}
 
export default Item;