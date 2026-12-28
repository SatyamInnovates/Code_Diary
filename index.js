const today_date = document.getElementById("today")
const save_btn = document.getElementById("save")
const note_area = document.getElementById("note_area")
const rate_select = document.getElementById("day_rate")

const date = new Date().toLocaleDateString("en-IN",{weekday:"long",day:"numeric",month:"long",year:"numeric"})
today_date.textContent = date;





save_btn.addEventListener("click",() => {
    let text = note_area.value;
    let mood = rate_select.value;

    const entries = JSON.parse(localStorage.getItem("entries")) || [];

    const data = {date:date,note:text,mood:mood}
    if(!text){
        return
    }
    entries.push(data)


    localStorage.setItem("entries",JSON.stringify(entries))

    note_area.value = "";

})

