import {useState} from "react";
import API from "../services/api";

function JournalForm({refresh}){

const [text,setText] = useState("");

const saveEntry = async ()=>{

await API.post("/journal",{
userId:"123",
ambience:"forest",
text
});

setText("");

refresh();

};

return(

<div>

<textarea
value={text}
onChange={e=>setText(e.target.value)}
placeholder="Write your journal..."
/>

<br/>

<button onClick={saveEntry}>
Save Entry
</button>

</div>

);

}

export default JournalForm;