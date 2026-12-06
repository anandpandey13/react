console.log("This is Anand's react journey");
console.log("Hello Buddy, Lets work for the change");

//LEVEL 1
const element1 = document.createElement("h1");
element1.textContent = "Hello coder army";
element1.className = "element1";
element1.id = "first";
element1.style.fontSize = "30px";
element1.style.backgroundColor = "orange";
element1.style.color = "white";
element1.style.textAlign = "center";

const element2 = document.createElement("h2");
element2.textContent = "this is second line";
element2.className = "element2";
element2.id = "second";
element2.style.fontSize = "20px";
element2.style.backgroundColor = "brown";
element2.style.color = "white";
element2.style.textAlign = "right";

//LEVEL 2
function createElement(tag, attributes, children) {
  const element = document.createElement(tag);
  element.textContent = children;
  for (const key in attributes) {
    if (key === "style") {
      Object.assign(element.style, attributes.style);
    } else element[key] = attributes[key];
  }
  return element;
}

const element3 = createElement(
  "h2",
  {
    className: "element3",
    id: "third",
    style: {
      fontSize: "50px",
      backgroundColor: "red",
      color: "white",
      textAlign: "left",
    },
  },
  "Third element",
);

const root = document.getElementById("root");
root.append(element1);
root.append(element2);

root.append(element3);

console.log("Execution is completed to use a function");

//next we can put this same function in a object
// and then will use it from that object name.

//LEVEL 3
// const React = {
//   createElement: function (tag, attributes, children) {
//     const element = document.createElement(tag);
//     element.textContent = children;
//     for (const key in attributes) {
//       if (key === "style") {
//         Object.assign(element.style, attributes.style);
//       } else element[key] = attributes[key];
//     }
//     return element;
//   },
// };

const element4 = React.createElement(
  "h2",
  {
    className: "element4",
    id: "four",
    style: {
      fontSize: "40px",
      backgroundColor: "green",
      color: "black",
      textAlign: "center",
    },
  },
  "Fourth element",
);

root.append(element4);

////NEXT we will eliminate need of this append method
// with a standardazed way.

//LEVEL 4
// const ReactDOM = {
//   render: function (child, parent) {
//     parent.append(child);
//   },
// };

const element5 = React.createElement(
  "h2",
  {
    className: "element5",
    id: "five",
    style: {
      fontSize: "80px",
      backgroundColor: "orange",
      color: "white",
      textAlign: "right",
    },
  },
  "Fifth element",
);

ReactDOM.render(element5, root);
//Next move is to comment down our custom React & custom ReactDOM objects.
//we will use actual React by adding those script files in our index.html 
//below are react CDNs 
//<script crossorigin src="https://unpkg.com/react@18/umd/react.development.js"></script>
//<script crossorigin src="https://unpkg.com/react-dom@18/umd/react-dom.development.js"></script>

//note that REact has now taken charge to update the dom via its virtual dom
//so anything we do mannually to read dom gets removed/overridden by react dom
// e.g. ReactDOM.render(element5, root); this will work
// but root.append(element2); will not work.