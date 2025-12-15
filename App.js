{
    /* 
    <div id="parent">
        <div id="child1">
            <h1>I'm h1 tag</h1>
            <h2>I'm h2 tag</h2>
        </div>
        <div id="child2">
            <h1>I'm h1 tag</h1>
            <h2>I'm h2 tag</h2>
        </div>
    </div> 
*/
}

const parent = React.createElement("div", { id: "parent" }, [
    React.createElement("div", { id: "child1" }, [React.createElement("h1", {}, "I'm h1 tag"), React.createElement("h2", {}, "I'm h2 tag")]),
    React.createElement("div", { id: "child2" }, [React.createElement("h1", {}, "I'm h1 tag"), React.createElement("h2", {}, "I'm h2 tag")]),
]);

// const h1 = React.createElement("h1", { id: "heading", customAttribute: "CustomValue" }, "hello World from React!");
console.log(parent); //prints object

//render method converts heading object into headin tag
const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(parent);
