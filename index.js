const today_date = document.getElementById("today")
const save_btn = document.getElementById("save")
const note_area = document.getElementById("note_area")
const rate_select = document.getElementById("day_rate")
const calender = document.getElementById("calender")


const date = new Date().toLocaleDateString("en-IN",{weekday:"long",day:"numeric",month:"long",year:"numeric"})
today_date.textContent = date;


function showEntries(selected_day = null){
    let entries = JSON.parse(localStorage.getItem("entries")) || [];

    if(selected_day !== null){
        const today = new Date()

        entries = entries.filter(entry => {
            const d = new Date(entry.time)

            return d.getDate() == selected_day && d.getMonth() == today.getMonth() && d.getFullYear() == today.getFullYear()
        })
    }

    list.textContent = ""

    if (entries.length === 0){
        list.textContent = "No entries Found"
        return
    }


    let month = {};
    for(const entry of entries){

        let m = new Date(entry.time);
        const key = m.toLocaleDateString("en-IN",{month:"long",year:"numeric"})

        if(!month[key]){
            month[key] = []
        }

        month[key].push(entry)

    } 

    for (const [key,notes] of Object.entries(month)){
        const month_div = document.createElement("div")
        month_div.className = "month_box"

        const h = document.createElement("h2")
        h.textContent = key
        month_div.append(h)
        for(const note of notes){
            const card = document.createElement("details")
            const summary = document.createElement("summary")
            const note_div = document.createElement("div")
            note_div.className = "note_div"

            summary.textContent = `${note.date} //// ${note.mood}`
            card.append(summary)
            note_div.textContent = note.note
            card.append(note_div)

            month_div.append(card)
            card.className = "entry"
        }
        list.append(month_div)

    }
}

showEntries()


save_btn.addEventListener("click",() => {
    let text = note_area.value.trim();
    let mood = rate_select.value;

    const entries = JSON.parse(localStorage.getItem("entries")) || [];
    const timestamp = Date.now();

    const data = {date:date,note:text,mood:mood,time:timestamp}
    if(!text){
        return
    }
    entries.push(data)


    localStorage.setItem("entries",JSON.stringify(entries))

    note_area.value = "";

    showEntries()
})


for(let i=1;i <= 31;i++){
    const box = document.createElement("div")
    box.className = "box"
    box.textContent = i
    
    
    box.addEventListener("click",() => {
        showEntries(i)
    })
    
    calender.append(box)

    
}



