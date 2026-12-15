/*So far we were creating and rendering react element using below code.

const element = React.createElement('h1',{id:'title'},"Hello Coder Army");

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(element);
*/

/* Now onwards we will use JSX - javascript xml
to use this, we will add babel cdn link in our index.html
<script src="https://unpkg.com/@babel/standalone/babel.min.js"></script>
in the same way what we did for react & reactDom
and add type="text/babel to pre-existing script "<script type="text/babel" src="./app.js"></script>
when we put type, the browser first lets babel convert the html tag into javascript and then run app.js

Babel is a javascript compiler - u can visit https://babeljs.io to try translating html element into js
Basically babel converts JSX into React.createElement() format.
(However, Now babel converts html tag to a jsx method which is part of importing react/jsx so no need to call even React expplicitly)
*/

/*
So, the final process is - 
JSX -->  React.createElement() --> React Element (JS Object)  -->  Real DOM(Html Element)
    BABEL                      REACT                        ReactDOM
*/

//Note that JSX and html element looks similar but they are different.
//E.g. we use class keyword in html but in JSX we use className because class is already a reserved keyword in JS.
//Also, there is a good habbit that if we have multiline JSX code,
// then it should be enclosed in the round bracket with a semicolon at end.

//when defining a jsx make sure to wrap all the element in a single element in case if we have multiple Elements.
//Because when converting jsx to React.createElement() Format, it will need only one root object to create.


const element = (<div>
<h1 id="firstElement">Helo coder army</h1>
<h2 id="secondElement">Hello coder army 2</h2>
<h3 id="thirdElement">Hello Coder Army 3</h3>
</div>);

const root=ReactDOM.createRoot(document.getElementById('root'))
root.render(element);

//See that we did not use React.createElement() by ourself.
// We just created React element using JSX and babel helped us getting the React object.

/*  Lets now study about React Components
A function returning jsx is itself component
we can use App() inside other components as well with <App/>
*/
function App(){
    return (
        <h1>Hello buddy ..... !!!!</h1>
    );
}

const myroot=ReactDOM.createRoot(document.getElementById('root'))
//root.render(App());
//root.render(<App/>);

//or we can do below as well
//const a = App()
const b = <App/>;
//myroot.render(a);
myroot.render(b);

/* Next, lets understand functions with parameter
*/