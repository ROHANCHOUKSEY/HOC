import React from 'react'
import WithAuth from '../Utils/withAuth'

const UserAuth = ({name, age}) => {
  return (
    <>  
        <h4>Welcome To The Home Page</h4>
        <p>name:{name}</p>
        <p>age: {age}</p>
    </>
  )
}

const CheckAuth = WithAuth(UserAuth);

export default CheckAuth;

