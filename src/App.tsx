import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import { useAppDispatch,useAppSelector } from './hooks/useStore'
import { increment,decrement, selectCounterState, selectCount } from './STORE/counter'
import { update,verify } from './STORE/user'
import './App.css'
import { selectUserState } from './STORE/user'

function App() {

    // const [count, setCount] = useState<null | number>(null)
    const count = useAppSelector(selectCount);
    const user = useAppSelector(selectUserState);
    const dispatch = useAppDispatch();
  
    const handleIncrement = () => {
      // store.dispatch(increment());
      // setCount(store.getState().counter.value)
      dispatch(increment());
    }
  
    const handleDecrement = () => {
      //store.dispatch(decrement());
      // setCount(store.getState().counter.value)
      dispatch(decrement())
    }
  
    const handleChangeName = () => {
      dispatch(update({
        ...user,
        name:"Tinubu"
      }))
    }
  
    return (
      <div className="App">
        <h1>Welcome, {user.name}</h1>
        <h2>{count}</h2>
        <div>
          <button onClick={handleDecrement}>Decrement</button>{' '}
          <button onClick={handleIncrement}>Increment</button><br/>
          <button onClick={handleChangeName}>Change Name</button>
        </div>
      </div>
    );
  }
  

export default App;
