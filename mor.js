const isMommyHappy = true

// Promise
const WillIGetANewPhone = new Promise(
    (resolve, reject)=>{
        if (isMommyHappy) {
            const phone = {
                brand: 'Samsung',
                color: 'Pink'
            }
            resolve(phone)
        } else {
            reject()
        }
    }
)

const askMom = function() {
    WillIGetANewPhone
    .then((thePhone)=>{console.log(`I GOT A NEW PHONE ${thePhone.brand}`)})
    .catch(()=>{console.log("ØV!, Mor er sur i dag!")})
}

///HUSK: askMom() skal ikke returnere noget
askMom()

console.log("Vi fortsætter koden her...")

function throwDice(){
    return new Promise((resolve, reject)=>{
        let eyes = Math.trunc(Math.random() * 6 ) + 1
        resolve(eyes)
    })
}

throwDice()
.then( e => {
    console.log(`Antal øjne: ${e}`)
})

let yatzyThrow = Promise.all([throwDice(), throwDice(), throwDice(), throwDice(), throwDice()])
yatzyThrow.then(
    results => {
        console.log(results)
    }
)

async function throw5Dice(){
    let eyes = await Promise.all([throwDice(), throwDice(), throwDice(), throwDice(), throwDice()])
    console.log(eyes)
}

throw5Dice()









fetch('https://randomuser.me/api/?results=5')
.then( response => {
    if (response.status == 200) {
        return response.json()
    }
})
.then( data => {
    for (user of data.results) {
        console.log(`Navnet er: ${user.name.first} ${user.name.last}`)
    }
})

async function fetchData() {
    const response = await fetch('https://randomuser.me/api/?results=5')
    const data = await response.json()
    for (user of data.results) {
        console.log(`Navnet er: ${user.name.first} ${user.name.last}`)
    }
}

fetchData()