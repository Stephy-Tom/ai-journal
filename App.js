import {useState,useEffect} from "react";
import API from "./services/api";

import JournalForm from "./components/JournalForm";
import JournalList from "./components/Journallist";
import Insights from "./components/Insights";

function App(){

const [entries,setEntries] = useState([]);
const [insights,setInsights] = useState(null);

const userId="123";

const loadEntries = async()=>{

const res = await API.get(`/journal/${userId}`);

setEntries(res.data);

};

const loadInsights = async()=>{

const res = await API.get(`/journal/insights/${userId}`);

setInsights(res.data);

};

useEffect(()=>{
loadEntries();
loadInsights();
},[]);

return(

<div style={{padding:"40px"}}>

<h1>AI Journal</h1>

<JournalForm refresh={loadEntries}/>

<JournalList entries={entries}/>

<Insights data={insights}/>

</div>

);

}

export default App;