import React from 'react'
import withCounter from '../Utils/withCounter'

const Counter = ({ count, increaseCountBtn, decreasCountBtn, resetBtn }) => {
    return (
        <>
            <h1>count: {count}</h1>
            <button onClick={increaseCountBtn}>increaseCountBtn</button>
            <button onClick={decreasCountBtn}>increaseCountBtn</button>
            <button onClick={resetBtn}>resetBtn</button>
        </>
    )
}

const EnhancedCounter = withCounter(Counter);

export default EnhancedCounter;