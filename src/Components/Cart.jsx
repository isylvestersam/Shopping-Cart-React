import carbonIcon from '../assets/icon-carbon-neutral.svg'


const Cart = () => {
  return ( <div className="flex flex-col w-full bg-[#FFFFFF] rounded-lg mb-25 pt-7 pb-5 px-7">
    <h3 className="text-left text-2xl font-bold text-[#C83B0E] mb-7">Your Cart (7) </h3>
    <div className="flex justify-between items-center w-full">
      <div className="flex flex-col gap-2 justify-between">
        <h3 className="text-lg font-semibold" >Classic Tiramisu</h3>
        <span className="flex gap-3">
          <p className="text-[#C83B0E] font-semibold">1x</p>
          <p className="text-gray-400 font-medium">@ 5.50</p>
          <p className="text-gray-500 font-semibold">$5.50</p>
        </span>
      </div>
      <button className="group">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-5 group-hover:stroke-red-500 ">
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
        </svg>
      </button>
    </div>
    <div className="w-full h-px bg-gray-100 my-4"></div>

    <div className="mt-3 flex flex-col">
      <div className="flex justify-between">
        <p>Order Total</p>
        <h3 className="font-bold text-2xl">$46.50</h3>
      </div>
      <div className='flex gap-2 justify-center my-4 py-5 rounded-lg px-3 bg-[#FCF8F5]'>
        <img src={carbonIcon} />
        <p>This is a <span className='font-semibold'>carbon-neutral</span> delivery </p>
      </div>
      <button className='mx-auto bg-[#C83B0E] w-full rounded-full py-3 text-white'>Confirm Order</button>
    </div>
  </div> 
);
}
export default Cart;