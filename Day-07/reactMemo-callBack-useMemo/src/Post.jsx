import React from "react";

const Post = React.memo(({add})=>{

    console.log("post render");

    return(
        <>
        <h1>Hi, I am rehana and my age is 25 {add} .</h1>
        </>
    )
})

export default Post;