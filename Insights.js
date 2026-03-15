function Insights({data}){

if(!data) return null;
console.log(data)
return(

<div>

<h3>Insights</h3>

<p>Total Entries: {data.totalEntries}</p>

<p>Top Emotion: {data.topEmotion}</p>

<p>Most Used Ambience: {data.mostUsedAmbience}</p>

</div>

);

}

export default Insights;