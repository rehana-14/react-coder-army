let count = 0;

function render(){
    document.getElementById("root").innerHTML = 
    `
    <p>This is the counter for javascript app</p>
    <h1>Counter : ${count}</h1>
    <button onclick="increment()">Increment</button>
    <button onclick="deccrement()">Decrement</button

    `;
}

function increment(){
    count++;
    render();
}

function deccrement(){
    count--;
    render();
}

render();