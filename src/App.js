//import logo from './logo.svg';
import './App.css';
import Hello from './components/Hello'
import PersonalDetails from './components/PersonalDetails';
import EducationalDetails from './components/EducationalDetails';
import {Welcome,Greet} from './components/Welcome';
import Greet1 from './components/Greet'
import { PropsWithFun } from './components/propsWithFun';
import ClassComponent from './components/classComp';
import ClassMovieComponent from './components/favMovie';
import ClasswithProps from './components/classwithProps';
import MyDetails from './components/myDetails';
import MyCar from './components/myCar';
import EventDemo from './components/eventDemo';
import Calculator from './components/calculator';
import Converter from './components/converter';
import {CounterNew } from './components/counterNew';
import CounterinClass from './components/counterinClass'
import { Message } from './components/message';
import { UseEffect } from './components/useEffect';
import { UseState } from './components/useState';

import React from 'react';
import { ComponentC } from './components/ComponentC';
import {CartComponent} from './components/CartComponent';
import ControlledForm from './components/ControlledForm';
import UncontrolledForm from './components/UncontrolledForm';
import { Navbar } from './routing/Navbar';
import { Route, Routes } from 'react-router-dom';
import Home from './routing/Home';
import About from './routing/About';
import Nomatch from './routing/Nomatch'
import Contact from './routing/Contact';

export const UserContext = React.createContext()
export const AddressContext = React.createContext()
export const ItemContext = React.createContext()
function App() {
  return (
    <div className="App">
		<Navbar/>
			<Routes>
				<Route path='/' element={<Home/>}></Route>
				<Route path='about' element={<About/>}></Route>
				<Route path='contact' element={<Contact/>}></Route>
				<Route path='*' element={<Nomatch/>}></Route>
			</Routes> <br/>
		
     {  
		//<UncontrolledForm/>
		
		//<ControlledForm/>
		
		// <UserContext.Provider value={"riddhi"}>
		// 	<AddressContext.Provider value={'Pune'}>
		// 		<ComponentC/>
		// 	</AddressContext.Provider>
		// </UserContext.Provider>

		//<ItemContext.Provider value={"Laptop"}>
			//<CartComponent/>
		//</ItemContext.Provider>
		
		//<UseState/>
		//<UseEffect/>
		//<Message/>
		//<CounterinClass/>
		
		//<CounterNew/>
		
	 	//<><Converter></Converter><Calculator></Calculator></>
	 /* <h1>Welcome to My World</h1>
	  <EventDemo></EventDemo>
      <MyCar></MyCar>
	  <hr></hr>
	  <MyDetails name="Riddhi" course="Java" doj="15 jun" address="Pune" QL="BE"/>

	  <ClasswithProps name="Java" tool="JDK"/>
	  <ClassComponent/>
	  <ClassMovieComponent/>
	  <Welcome/>
	  <Hello/>
	  <hr></hr>
	  <Greet/>
	  <PersonalDetails/>
	  <hr></hr>
	  <EducationalDetails/>
	  <hr></hr>
	  <Greet1/>
	  <hr></hr>
	  <PropsWithFun num='2' name="RAM" state="MH" edu="12 th pass"/>
	  <PropsWithFun num='3' name="Lili" state="MP" edu="12 th pass"/>
	  <PropsWithFun num='5' name="MAS" state="MP" edu="12 th pass"/> 
	  */
	}
		

    </div>
  );
  
}export default App;
// import React from 'react';
// import {useSelector,useDispatch} from 'react-redux';
// import {increment,decrement,reset} from './redux/counterSlice';

// function App(){
// 	const count=
// 	useSelector((state)=>state.counter.value);
// 	const dispatch = useDispatch();
// 	return(
// 		<div>
// 			<h1>Counter:{count}</h1>
// 			<button onClick={() => 
// 				dispatch(increment())}>Increment</button>
// 			<button onClick={() => 
// 				dispatch(decrement())}>Decrement</button>
// 			<button onClick={() => 
// 				dispatch(reset())}>Reset</button>
// 			</div>
			
// 	);
// }export default App;