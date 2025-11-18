import Item from "./Item"
import Cart from "./Cart"
import { useReducer } from "react"

const ADD_ITEM = 'add-item';
const REMOVE_ITEM = 'remove-item';

const initialState = {}


function reducer( state, action ) {
  switch (action.type) {
    case ADD_ITEM:
      const { id, thumbnail, subTitle, title, price } = action.payload
      const addQuantity = state[id]?.quantity || 0
      return {
        ...state, [id]: { thumbnail, subTitle, price, title, quantity: addQuantity + 1 }
      }
    case REMOVE_ITEM:
      const removeQuantity = state[action.payload]?.quantity || 0;
      if (removeQuantity <= 1 ) {
        const newState = { ...state };
        delete newState[action.payload];
        return newState;
      }
      return {
        ...state,
        [action.payload]: { ...state[action.payload], quantity: removeQuantity - 1 }
      }
  }
}

function App() {
  
  
  const [state, dispatch] = useReducer(reducer, initialState)

  function handleAddItem(product) {
    dispatch({ type: ADD_ITEM, payload: product })
  }

  function handleRemoveItem(id) {
    dispatch({ type: REMOVE_ITEM, payload: id })
  }
  

  return (
    <>
      <div className="container pt-8 px-7 mx-auto flex flex-col items-center"> 
        <h3 className="text-5xl font-bold pb-10">Desserts</h3>
        <Item handleAddItem={handleAddItem} handleRemoveItem={handleRemoveItem} cartState={state} />
        <aside className="w-full ">
          <Cart />
        </aside>
      </div>
    </>
  )
}

export default App
