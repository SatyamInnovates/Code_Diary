const today_date = document.getElementById("today")
const save_btn = document.getElementById("save")
const note_area = document.getElementById("note_area")
const rate_select = document.getElementById("day_rate")
const list = document.getElementById("list")

const date = new Date().toLocaleDateString("en-IN",{weekday:"long",day:"numeric",month:"long",year:"numeric"})
today_date.textContent = date;


function showEntries(){
    const entries = JSON.parse(localStorage.getItem("entries")) || [];

    list.textContent = ""
    
    for(const entry of entries){

    
        const card = document.createElement("details")
        const summary = document.createElement("summary")
        const note_div = document.createElement("div")
        note_div.className = "note_div"

        summary.textContent = `${entry.date} //// ${entry.mood}`
        card.append(summary)
        note_div.textContent = entry.note
        card.append(note_div)

        list.prepend(card)
        card.className = "entry"
        
    } 

}

showEntries()


save_btn.addEventListener("click",() => {
    let text = note_area.value.trim();
    let mood = rate_select.value;

    const entries = JSON.parse(localStorage.getItem("entries")) || [];

    const data = {date:date,note:text,mood:mood}
    if(!text){
        return
    }
    entries.push(data)


    localStorage.setItem("entries",JSON.stringify(entries))

    note_area.value = "";

    showEntries()
})


