// create react element
// parameter --> type, props{id, classname, style}
// const element = React.createElement("h1", {id:"title"}, "Hello Coder Army" );

// const element2 = React.createElement("div", null, 
//     React.createElement("h1", null, "Hello Coders"), 
//     React.createElement("h2", null, "Hi"))

// const element = <h1 id="title" className="first">Hello Coder Army</h1>;
// const element2 = ( <div>
//     <h1>Hello Coders</h1>
//     <h2>Hello</h2>
// </div> );
// console.log(element2);

// React element in JSX
// const element3 = ( <div>
//     <h1>Hello CODERS</h1>
//     <h2>Hi Rehana</h2>
//     </div>
// )

// React Component
// function App(name){
//     return(
//         <h1>Hello Coder Army {10+20}</h1>
//     );
// }
// const a = App("Rehana");
// number, string 
// true, false, null , undefind --> render but not shown in UI
// array--> can be shown
// const element = <h1>Hello {[10, 12, 11]}</h1>
// object --> through an error
// const element2 = <h1>Hello {{name: "Rehana", age: 25}}</h1>

// const age = 12;

// const element3 = <h1>Hello {age > 18? "Adult" : "Kid"}</h1>

// const isLogged = false;
// const element4 = <h1>Hello {isLogged? <h1>Logged In</h1> : <h2>Sign In</h2>}</h1>

// const courses = ["HTML", "CSS", "JavaScript", "React"];
// // <li>HTML</li> <li>CSS</li> <li>JavScript</li> <li>React</li>

// const element = (
//     <ul>
//         {courses.map(course => <li>{course}</li>)}
//     </ul>
// )


// const ab = {backgroundColor: "orange", color:"while"}
// const element = <h1 id="title" className="first" style={{backgroundColor: "orange", color:"while"}}>Hello Rehana</h1>

// function App(props){
//     return(
//         <h1>Hello Coder {props.name}, {props.age}</h1>
//     )

// };

// { props
//     name:"Rehana", 
//     age:25
// }

// const element = <App name = "Rehana" age = {25}></App>

const props = {
    name:"Rehana",
    age: 25
}

// const {name, age} = props; --> destructuring

function Header({name}){
    return(
        <h1>{name} Welcome to Bangladesh Election Commision Website</h1>
    )
}

function Main({name, age, city}){
    return(
        // <h2>This is information about us.</h2>
        <>
        <h2>Hi {name}</h2>
        <h3>{age >= 18? "You are eligible for vote" : "You are not eligible for vote"}</h3>
        <p>Your city is Dhaka </p>
        </>
    )
}

function Footer(){
    return(
        <h3>Thanks for visiting our website....</h3>
    )
}


function App(){
    return(
        <>     
        <Header name="Rehana"></Header>
        <Main user={{name:"Rehana", age:25, city:"Dhaka"}}></Main>
        <Footer/>
        </>
    )
}


// create root to render elements
const root = ReactDOM.createRoot(document.getElementById("root"));

// render the element to the root
// root.render(<h1>Hello Coder Army</h1>);
// root.render(App());
// root.render(<App/>)
root.render(App());