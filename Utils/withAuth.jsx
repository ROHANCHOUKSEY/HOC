    const WithAuth = (Component) => {
        const isLoggined = true;
        return function Auth(props) { //return new component when HOC is call, Retuen a new component
            return (
                <>
                    {isLoggined ? <Component {...props} /> : (<p>Loggined First....</p>)}
                </>         
            ) // return jsx , normal react component do , return jsx when the new component is render
        }
    } 


    export default WithAuth;