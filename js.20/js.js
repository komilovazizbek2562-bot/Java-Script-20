const btnEl = document.querySelector("#generate"),
    minEl = document.querySelector("#min"),
    maxEl = document.querySelector("#max"),
    placeholderEl = document.querySelector("#placeholder")

btnEl.addEventListener('click', generate)


function generate() {

    // console.log(minEl);
    // console.log(maxEl);
    
    const min = Number(minEl.value)
    const max = Number(maxEl.value)
        
    const getRandomNumber = (min, max) => {
    return Math.floor(Math.random() * (max - min + 1) + min)
}

if(minEl.value === '' || maxEl.value === ''){
    placeholderEl.textContent = '#'
    a = alert("son kirit")
}

}


