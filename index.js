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

        let l = document.createElement("p");

        l.textContent = `${entry.date} and ${entry.note} and ${entry.mood}`
        list.append(l)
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


