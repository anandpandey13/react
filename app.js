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

##################################################
/*
Right now if we do ReactDOM.render(element5, root) then all other element will be removed and 
element5 will start rendering for root Component.

e.g. 
ReactDOM.render(element1, root)
ReactDOM.render(element2, root)
ReactDOM.render(element3, root)
Then final display will be element3 only not element 1 or 2.
This is because render does not append, it overrides any previous component and attaches only current element.

This means we can target only selected component with their id,
and remove/replace their content only (without hampering any other component.)

#########################################
when we used our custom React object and created the element then we had the element
in a single line like a html element e.g. below
<h2 class="element4" id="four" style="font-size: 40px; background-color: green; color: black; text-align: center;">Fourth element</h2>

but when we do the same element creation by original React, then the output comes in a json format
with many information like $$typeof:Symbol(react.element), key:null, props value in json then ref, type etc.

#########################################
React's Job - The WHAT - Its job is only to describe what the UI should look like. It does not create DOM elements.
              It only creates lightweight Javascript objects that act as blueprints.
              (e.g. It does not do createElement() )
              (The object which React gave us is also called the Virtual DOM)

ReactDOM's Job - The HOW - This is the renderer. (It actually does createElement())
                 Its job is to take the blueprint from React and actually build the UI for a specific platform
                 (in this case, a web browser's DOM.)

#########################################
Next question is why 2 different objects - React & ReactDOM? why not just one React?
The answer is React is used in web, react native, react-pdf etc.
React Dom is used only by web (browsers) to understand and render the object provided by React.
React native (to display ui on mobiles) and react-pdf have their different rendering engines,
so they wont understand dom created by web.
React native and react-pdf uses React for getting object,
after that they render the object by their own rendering engines.

#########################################
from 55 mins
Spread operator in javascript - 
The spread operator (...) expands arrays or objects into individual elements or properties
    for copying, merging, or passing values.
About spread operator and below is its example
const React = {
createElement=function(type,props,children){
return {
  type:type,
  props:{
  ...props,
  childern:childern
  }
}

        } function closed
  } react object closed

###########################################
Next action is to see through code about the difference between React & ReactDOM in a word doc
(The object which React gave us is also called the Virtual DOM)
*/