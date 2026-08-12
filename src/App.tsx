
import './App.css'
import {IfElseExample} from './IfCond';
import {Share} from './Share';
import {TernaryExample} from "./Ternary"
import {Notification1} from "./LogicalAnd"
import {LogicalorExample} from "./LogicalOR"

import {ShowDetails} from "./ShowHide"

 
function App() {
return (
  <>
   <Share>
   <IfElseExample />
   
  </Share>

  <Share>
     <TernaryExample/>
  </Share>

<Share>
  <Notification1/>
</Share>

<Share>
<LogicalorExample/>
</Share>
 

<Share>
  <ShowDetails/>
</Share>

  </>);

}

export default App
