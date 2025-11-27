import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import { BrowserRouter } from 'react-router-dom';
import{ Provider } from 'react-redux';
import { store } from './redux/store';
////*******************with JSX DOM******************************************************* */
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
   
  //   <BrowserRouter>
  //     <App />
  //   </BrowserRouter>
  <React.StrictMode>
    <BrowserRouter>
    <Provider store={store}>
      <App/>
    </Provider>
    </BrowserRouter>
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();




// ////******************without JSX DOM********************************************************** */
// const elementbye = React.createElement(
// 'div',{ classname:'byeContainer' },
// React.createElement('h1',null,'Bye Bye')
// );

// const element = React.createElement(
//   'div',{classname:'my-container'},
//   //React.createElement('h1',{id:"h1tag"},'Hello,All'),
//   //React.createElement('p',null,'Welcome to Ivendant.'),
//   //React.createElement('p',null,'Bye Bye.'),
//   React.createElement('h1',null,'Good Morning'),
//   React.createElement('div',null,elementbye)
//  // React.createElement('div',null,element2)

// );



// const root=ReactDOM.createRoot(document.getElementById('root'));
// root.render(element)






