const coinContainer = document.getElementById("coins")
const previewContainer = document.getElementById("previewCoins")

async function getCoins(){

coinContainer.innerHTML = `
<div class="text-center text-white">
Loading crypto data...
</div>
`

try{

const response = await fetch(
"https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=9&page=1&sparkline=false"
)

const data = await response.json()

coinContainer.innerHTML = ""
previewContainer.innerHTML = ""

data.forEach((coin,index)=>{

/* MAIN DASHBOARD */

if(index < 9){

const div = document.createElement("div")

div.className="col-md-4 mb-4"

const changeColor = coin.price_change_percentage_24h >= 0
? "text-success"
: "text-danger"

div.innerHTML = `

<div class="card p-3">

<div class="d-flex align-items-center mb-3">

<img src="${coin.image}" width="30" class="me-2">

<h5 class="mb-0">${coin.name}</h5>

</div>

<p class="mb-1">Price: $${coin.current_price}</p>

<p class="${changeColor}">
24h: ${coin.price_change_percentage_24h.toFixed(2)}%
</p>

</div>

`

coinContainer.appendChild(div)

}

/* HERO PREVIEW CARD */

if(index < 5){

const preview = document.createElement("div")

preview.className="preview-coin"

preview.innerHTML = `

<div class="d-flex align-items-center">

<img src="${coin.image}" width="20" class="me-2">

${coin.name}

</div>

<div>

$${coin.current_price}

</div>

`

previewContainer.appendChild(preview)

}

})

}catch(error){

coinContainer.innerHTML = `
<div class="text-danger text-center">
Failed to load crypto data
</div>
`

}

}

getCoins()

/* AUTO REFRESH EVERY 30s */

setInterval(getCoins,30000)