function JournalList({entries}){

return(

<div>

<h3>Previous Entries</h3>

{entries.map(e=>(
<div key={e._id}>
<p>{e.text}</p>
</div>
))}

</div>

);

}

export default JournalList;