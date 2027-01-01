const today_date = document.getElementById("today")
const save_btn = document.getElementById("save")
const note_area = document.getElementById("note_area")
const rate_select = document.getElementById("day_rate")
const calender = document.getElementById("calender")
const panel = document.getElementById("note_panel")
const saved_date = document.getElementById("saved_date")
const saved_data = document.getElementById("saved_data")
const saved_mood = document.getElementById("saved_mood")
const saved_note = document.getElementById("saved_note")
const close_note = document.getElementById("close_note")



const date = new Date().toLocaleDateString("en-IN",{weekday:"long",day:"numeric",month:"long",year:"numeric"})
today_date.textContent = date;


function showEntries(selected_day = null){
    let entries = JSON.parse(localStorage.getItem("entries")) || [];

    if(selected_day !== null){
        const today = new Date()

        const month = today.toLocaleDateString("en-IN",{month:"long",year:"numeric"})

        entries = entries.filter(entry => {
            const d = new Date(entry.time)

            return d.getDate() == selected_day && d.getMonth() == today.getMonth() && d.getFullYear() == today.getFullYear()
        })
    }

    list.textContent = ""

    if (entries.length === 0){
        const empty = document.createElement("div")
        empty.className = "empty_entry"

        empty.textContent = "Go on! Write your day and save it"
        list.append(empty)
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
            const card = document.createElement("button")
            card.type = "button"
            card.className = "entry"
            card.textContent = `${note.date} . ${note.mood || "Ig it was good? XD"}`
            
            card.addEventListener("click",() => {
                saved_date.textContent = note.date
                saved_mood.textContent = `Mood: ${note.mood || "Not recorded"}`
                saved_note.value = note.note

                panel.showModal()
            })
            month_div.appendChild(card)
        }
        list.append(month_div)

    }
}

showEntries()

close_note.addEventListener("click",() => {
    panel.close()
})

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
    document.getElementById(`day-${today.getDate()}`).classList.add("glow")
    note_area.value = "";

    showEntries()

})

const today = new Date()
const month = today.toLocaleDateString("en-IN",{month:"long",year:"numeric"})

const month_heading = document.createElement("h2")
month_heading.className = "calender"

month_heading.textContent = month

const weekdays = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"]

const firstday = new Date(today.getFullYear(),today.getMonth(),1).getDay()
const totaldays = new Date(today.getFullYear(),today.getMonth() + 1,0).getDate()
calender.append(month_heading)



for (const day of weekdays){
    const week_day = document.createElement("div")
    week_day.className = "week_day"
    week_day.textContent = day
    calender.append(week_day)

}




for(let i=0;i < firstday;i++){

    const box = document.createElement("div")
    box.className = "box"

    calender.append(box)

    
}
const entries =  JSON.parse(localStorage.getItem("entries")) || []

for(let i=1;i <= totaldays;i++){
    const box = document.createElement("div")
    box.className = "box"
    box.id = `day-${i}`
    box.textContent = i
    if (i === today.getDate()){
        box.classList.add("today")
    }

    const hasEntry = entries.some(entry => {
        const d = new Date(entry.time)

        return d.getDate() == i && d.getMonth() == today.getMonth() && d.getFullYear() == today.getFullYear()
    })

    if(hasEntry){
        box.classList.add("glow")
    }

    box.addEventListener("click" , () => {
        const previous = calender.querySelector(".selected")

        if(previous){
            previous.classList.remove(".selected")
        }

        box.classList.add("selected")
        showEntries(i)
    })
    calender.append(box)
}



