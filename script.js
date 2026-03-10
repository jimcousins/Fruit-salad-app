const fruitForm = document.querySelector("#inputSection form")
const fruitList = document.querySelector("#fruitSection ul")
const fruitNutrition = document.querySelector("#nutritionSection span")
const fruitImage = document.querySelector("#imageSection ul")

fruitForm.addEventListener("submit", extractFruit)

function extractFruit (e){
    e.preventDefault()
    if (e.target.fruitInput.value === "" || e.target.fruitInput.value === "."){
        e.target.fruitInput.value = ""
    } else{
        fetchFruit(e.target.fruitInput.value)
        e.target.fruitInput.value = ""
    }
}

let kcal = 0


function addFruit (fruit) {
    const li = document.createElement("li")
    li.textContent = fruit.name
    li.addEventListener("click", removeFruit)
    fruitList.appendChild(li)
    kcal += fruit.nutritions.calories
    fruitNutrition.textContent = kcal
}

async function fetchFruit(fruit){
    try {
        const resp = await fetch(`https://fruit-salad-api-backend-intro.onrender.com/fruits/${fruit}`)
        if (resp.ok) {
            const data = await resp.json()
            addFruit(data)
            const imageResp = await fetch(`https://pixabay.com/api/?key=54809996-f9e360964dd93e3680f1ab46b&q=${data.name}&image_type=photo&pretty=true`)
            console.log(imageResp);
            if (imageResp.ok){
                imageData = await imageResp.json()
                console.log(imageData.hits[0].previewURL);
                const li = document.createElement("li")
                li.innerHTML = `<img src="${imageData.hits[0].previewURL}" alt="${data.name}">`
                li.setAttribute("id",`${data.name}`)
                fruitImage.appendChild(li)
            }else{
                throw `Error: http status code = ${imageResp.status}`
            }
        }   else {
            throw `Error: http status code = ${resp.status}`
        }
    }catch (err) {
        console.log(err)
    }
}



async function removeFruit(e) {
    try {
        e.target.remove()
        const resp = await fetch(`https://fruit-salad-api-backend-intro.onrender.com/fruits/${e.target.textContent}`)

        if (resp.ok){
            const data = await resp.json()
            kcal -= data.nutritions.calories
            fruitNutrition.textContent = kcal
            fruitImage.removeChild(document.querySelector(`#${data.name}`))
        }
    }catch (err) {
        console.log(err)
    }
}
