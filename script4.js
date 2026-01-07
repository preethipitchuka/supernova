const fetchData = async (cityname) => {
    const apikey = '721f311a78780895da4d03d6435f6555'
    const error = document.getElementById("error");
    const output = document.getElementById("output");
    const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${cityname}&appid=${apikey}&$units=metric`)
    if (!response.ok) {
        error.textContent = "fail to fetch"
    }
    const data = await response.json()
    console.log(data)

}
const callerfun = () => {
    const searchinput = document.getElementById("searchinput").value.trim();
    const error = document.getElementById("error")
    error.style.color = "red";
    if (!searchinput) {
        error.textContent = "enter ur city"
        return
    }
    console.log(searchinput)
    fetchData(searchinput)
}