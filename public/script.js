const schemes = [

{
name:"National Scholarship Portal",
category:"student",
incomeLimit:500000,
area:"Both",
link:"https://scholarships.gov.in"
},

{
name:"PM Kisan Samman Nidhi",
category:"farmer",
incomeLimit:200000,
area:"Rural",
link:"https://pmkisan.gov.in"
},

{
name:"Beti Bachao Beti Padhao",
category:"women",
incomeLimit:300000,
area:"Both",
link:"https://wcd.nic.in"
},

{
name:"Senior Citizen Pension Scheme",
category:"senior",
incomeLimit:200000,
area:"Both",
link:"https://nsap.nic.in"
},

{
name:"Ayushman Bharat Yojana",
category:"general",
incomeLimit:300000,
area:"Both",
link:"https://pmjay.gov.in"
},

{
name:"PM Awas Yojana",
category:"general",
incomeLimit:600000,
area:"Both",
link:"https://pmaymis.gov.in"
}

]

const params = new URLSearchParams(window.location.search)

const income = parseInt(params.get("income"))
const area = params.get("area")
const category = params.get("category")

const container = document.getElementById("schemeResults")

let found = false

schemes.forEach(scheme => {

if(
income <= scheme.incomeLimit &&
(scheme.area === area || scheme.area === "Both") &&
scheme.category === category
){

found = true

const card = document.createElement("div")

card.className = "scheme-card"

card.innerHTML = `
<h3>${scheme.name}</h3>
<p>Category: ${scheme.category}</p>
<a href="${scheme.link}" target="_blank">Visit Official Website</a>
`

container.appendChild(card)

}

})

if(!found){

container.innerHTML = "<h2 style='text-align:center'>No schemes found for your selection.</h2>"

}

/* SIMPLE MAP */

if(navigator.geolocation){

navigator.geolocation.getCurrentPosition(function(position){

const lat = position.coords.latitude
const lon = position.coords.longitude

const mapFrame = document.getElementById("map")

mapFrame.innerHTML = `
<iframe
width="100%"
height="400"
style="border:0"
loading="lazy"
allowfullscreen
src="https://maps.google.com/maps?q=${lat},${lon}&z=15&output=embed">
</iframe>
`

})

}