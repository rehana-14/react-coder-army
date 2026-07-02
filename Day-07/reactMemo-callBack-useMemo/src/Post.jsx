import React from "react";

const Post = React.memo(({value})=>{

    console.log("post render");

    return(
        <>
        <h1>Hi, I am {value.name} and my age is {value.age}.</h1>
        </>
    )
})

export default Post;