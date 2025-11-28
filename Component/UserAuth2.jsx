import React from 'react'
import WithAuth from '../Utils/withAuth';

const UserAuth2 = () => {
  return (
    <div>UserAuth2</div>
  )
}

const CheckAuth2 = WithAuth(UserAuth2);

export default CheckAuth2;   