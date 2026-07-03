import { useRef } from "react";


function Video(){
    
    const videoRef = useRef(null);

    function handleStart(){
        videoRef.current.play();
    }

    function handleStop(){
        videoRef.current.pause();
    }

    function handleRestart(){
        videoRef.current.currentTime = 0;
    }

    function handleForward(){
        videoRef.current.currentTime += 3;
    }

    function handleBackward(){
        videoRef.current.currentTime -= 3;
    }

    return(
        <>
        <video ref={videoRef} src="/14611303_1080_1920_60fps.mp4" height="400px" width="300px"></video>
        <div>
            <button onClick={handleStart}>start</button>
            <button onClick={handleStop}>stop</button>
            <button onClick={handleRestart}>Restart</button>
            <button onClick={handleForward}>+ 3sec</button>
            <button onClick={handleBackward}>- 3sec</button>
        </div>
        </>

    )
    


}

export default Video;