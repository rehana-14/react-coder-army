
// attributes = {
//     className: "element",
//     id: "first",
    //    style: {
    //     backgroundColor:"orange"
    //     fontSize:"50px"
    //     color: "white"

    //    }
// }

// element = {
//     tag: "h1",
//     children: "Hello Coder Army",
//     className: "element",
//     id: "first",
// style: {
    //     backgroundColor:"orange"
    //     fontSize:"50px"
    //     color: "white"

    //    }
// }

// function createElement(tag, attributes, children){
//     const element = document.createElement(tag);
//     element.textContent = children;

//     for(const key in attributes){
//         if(key === 'style'){
//             Object.assign(element.style, attributes.style);
//             // object.assign() --> copy one object property to another object
//         }
//         else{
//         element[key] = attributes[key];
//         }
//     }

//     return element;

// }

// Custom react
// const React = {
//     createElement: function(tag, attributes, children){
//     const element = document.createElement(tag);
//     element.textContent = children;

//     for(const key in attributes){
//         if(key === 'style'){
//             Object.assign(element.style, attributes.style);
//             // object.assign() --> copy one object property to another object
//         }
//         else{
//         element[key] = attributes[key];
//         }
//     }

//     return element;

// }
// }

// const ReactDOM = {

//     render: function(child, parent){
//         parent.append(child);
//     }
// }

// Original React
const React = {
    createElement: function(type, props, children){
        return{
            type: type,
            props: {
                ...props,
                children: children
            }
        }
    }
}

// react element that created as an object
// const reactElement = {
//     type: "h1",
//     props: {
//         className: "elememt",
//         id:"first",
//             style:{backgroundColor:"orange", fontSize:"50px", color:"white"},
//         children: "Hello Coder Army"
//         }
        

//     }

// ReactDOM to create the element from react object and attach with actual DOM
const ReactDOM = {
    render: function(reactElement, root){
        // empty the container
        // root.innerHTML = " ";

        // 1. create the element
        const element = document.createElement(reactElement.type);

        // 2. get the element properties(props)
        // get the props
        const {props} = reactElement;
        // get into every props as key 
        for(const key in props){
            // 3. set props to element 
            if(key === "style"){
                Object.assign(element.style, props.style);
            }
            else if(key === "children"){
                element.textContent = props[key];
            }
            else{
                element[key] = props[key];
            }
        }
        root.append(element);
    }
}

// ELEMEMT Create
const element1 = React.createElement("h1", {className: "elememt", id:"first", style: {backgroundColor:"orange", fontSize:"50px", color:"white"}}, "Hello Coder Army");
const element2 = React.createElement("h2", {className: "element", id:"second",  style: {backgroundColor:"pink", fontSize:"30px", color:"blue"}}, "Strike is launched");

// passing the element to the actual DOM
ReactDOM.render(element1, document.getElementById("root"));
ReactDOM.render(element2, document.getElementById("root"));

// const div = React.createElement("div", null, element1, element2, "Hello Coders");

// main container to render react element
// const root = ReactDOM.render(document.getElementById("root"));
// root.render(div);

// ReactDOM.render(div, document.getElementById("root"));






// console.log(element1);
// create a h1 element using js
// const el1 = document.createElement("h1");
// el1.textContent = "Hello Coder Army";
// el1.className = "element";
// el1.id = "first";
// el1.style.backgroundColor = "orange";
// el1.style.fontSize = "50px";
// el1.style.color = 'white';

// const el2 = document.createElement("h2");
// el2.textContent = "Strike is launched";
// el2.className = "element";
// el2.id = "second";
// el2.style.backgroundColor = "pink";
// el2.style.fontSize = "30px";
// el2.style.color = 'green';

// const root = document.getElementById("root");
// ReactDOM.render(element1, root);
// ReactDOM.render(element2, root);