import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { decrement, increment, incrementByAmount, reset } from "../redux/counterSlice";
import { useState } from "react";

const Counter = () => {
  const [amount,setAmount]=useState(0)
  const {count} = useSelector(state=>state.counterReducer)
  const dispatch =useDispatch()
  const handleIncrementAmount =()=>{
    if(amount){
      console.log(typeof(amount));
      
      dispatch(incrementByAmount(+amount))
    }else{
      alert('Enter a valid amount')
    }
  }
  return (
    <div className="d-flex flex-column gap-3 border p-5">
      <h1 style={{fontSize:'3.5rem'}} className="mt-4 p-3 text-center">{count}</h1>
      <div className="mt-4 d-flex justify-content-between gap-1">
        <button onClick={()=>dispatch(decrement())} className="btn btn-warning rounded-pill ">Decrement</button>
        <button onClick={()=>dispatch(reset())} className="btn btn-danger  rounded-pill">Reset</button>
        <button onClick={()=>dispatch(increment())} className="btn btn-success rounded-pill">Increment</button>
      </div>
      <div className="d-flex gap-2 mt-2">
        <input onChange={(e)=>setAmount(e.target.value)}  placeholder="Enter a number" className="form-control rounded-4" type="number" />
        <button onClick={handleIncrementAmount} className="btn btn-primary rounded-4 lh-1">Increment by Amount</button>
      </div>
    </div>
  );
};

export default Counter;
