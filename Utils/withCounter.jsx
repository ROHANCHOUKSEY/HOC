import { useState } from "react";

const withCounter = (Component) => {
    return function counter(props){
        const[count, setCount] = useState(0);
        // const[increaseCount, setIncreaseCount] = useState(0);
        // const[decreaseCount, setDecreaseCount] = useState(0);
        const increaseCount = () => {
            setCount(prev => prev + 1);
        }

        const decreasCount = () => {
            setCount(prev => prev - 1);
        }

        const reset = () => {
            setCount(0);
        }

        return (
            <>
                <Component count={count} increaseCountBtn={increaseCount} decreasCountBtn={decreasCount} resetBtn={reset}  {...props}/>
            </>
        ) 
    }
}

export default withCounter; 