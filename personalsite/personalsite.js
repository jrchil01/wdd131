const guessPeople = [
    {
        id: 0,
        name: 'Abigail',
        gender: 'female',
        hair: 'brown',
        eyes: 'brown',
        imgSrc: 'images/femalebrownbrown.png' ,
        imgAlt: 'A woman with brown hair and brown eyes'
    },
    {
        id: 1,
        name: 'Beatrice',
        gender: 'female',
        hair: 'brown',
        eyes: 'blue',
        imgSrc: 'images/femalebrownblue.png',
        imgAlt: 'A woman with brown hair and blue eyes'
    },
    {
        id: 3,
        name: 'Charlotte',
        gender: 'female',
        hair: 'brown',
        eyes: 'green',
        imgSrc: 'images/femalebrowngreen.png',
        imgAlt: 'A woman with brown hair and green eyes'
    },
    {
        id: 4,
        name: 'Darla',
        gender: 'female',
        hair: 'black',
        eyes: 'blue',
        imgSrc: 'images/femaleblackblue.png',
        imgAlt: 'A woman with black hair and blue eyes'
    },
    {
        id: 5,
        name: 'Erika',
        gender: 'female',
        hair: 'black',
        eyes: 'brown',
        imgSrc: 'images/femaleblackbrown.png',
        imgAlt: 'A woman with black hair and brown eyes'
    },
    {
        id: 6,
        name: 'Frances',
        gender: 'female',
        hair: 'black',
        eyes: 'green',
        imgSrc: 'images/femaleblackgreen.png',
        imgAlt: 'A woman with black hair and green eyes'
    },
    {
        id: 7,
        name: 'Georgia',
        gender: 'female',
        hair: 'red',
        eyes: 'blue',
        imgSrc: 'images/femaleredblue.png',
        imgAlt: 'A woman with red hair and blue eyes'
    },
    {
        id: 8,
        name: 'Harriet',
        gender: 'female',
        hair: 'red',
        eyes: 'brown',
        imgSrc: 'images/femaleredbrown.png',
        imgAlt: 'A woman with red hair and brown eyes'
    },
    {
        id: 9,
        name: 'Ivy',
        gender: 'female',
        hair: 'red',
        eyes: 'green',
        imgSrc: 'images/femaleredgreen.png',
        imgAlt: 'A woman with red hair and green eyes'
    },
    {
        id: 10,
        name: 'June',
        gender: 'female',
        hair: 'blond',
        eyes: 'green',
        imgSrc: 'images/femaleblondgreen.png',
        imgAlt: 'A woman with blond hair and green eyes'
    },
    {
        id: 11,
        name: 'Karly',
        gender: 'female',
        hair: 'blond',
        eyes: 'blue',
        imgSrc: 'images/femaleblondblue.png',
        imgAlt: 'A woman with blond hair and blue eyes'
    },
    {
        id: 12,
        name: 'Lulu',
        gender: 'female',
        hair: 'blond',
        eyes: 'brown',
        imgSrc: 'images/femaleblondbrown.png',
        imgAlt: 'A woman with blond hair and brown eyes'
    },
    {
        id: 13,
        name: 'Abram',
        gender: 'male',
        hair: 'red',
        eyes: 'green',
        imgSrc: 'images/maleredgreen.png',
        imgAlt: 'A man with red hair and green eyes'
    },
    {
        id: 14,
        name: 'Benjamin',
        gender: 'male',
        hair: 'red',
        eyes: 'blue',
        imgSrc: 'images/maleredblue.png',
        imgAlt: 'A man with red hair and blue eyes'
        
    },
    {
        id: 15,
        name: 'Charlie',
        gender: 'male',
        hair: 'red',
        eyes: 'brown',
        imgSrc: 'images/maleredbrown.png',
        imgAlt: 'A man with red hair and brown eyes'
    },
    {
        id: 16,
        name: 'David',
        gender: 'male',
        hair: 'blond',
        eyes: 'brown',
        imgSrc: 'images/maleblondbrown.png',
        imgAlt: 'A man with blond hair and brown eyes'
    },
    {
        id: 17,
        name: 'Evan',
        gender: 'male',
        hair: 'blond',
        eyes: 'green',
        imgSrc: 'images/maleblondgreen.png',
        imgAlt: 'A man with blond hair and green eyes'
    },
    {
        id: 18,
        name: 'Franklin',
        gender: 'male',
        hair: 'blond',
        eyes: 'blue',
        imgSrc: 'images/maleblondblue.png',
        imgAlt: 'A man with blond hair and blue eyes'
    },
    {
        id: 19,
        name: 'Gus',
        gender: 'male',
        hair: 'black',
        eyes: 'blue',
        imgSrc: 'images/maleblackblue.png',
        imgAlt: 'A man with black hair and blue eyes'
    },
    {
        id: 20,
        name: 'Hugh',
        gender: 'male',
        hair: 'black',
        eyes: 'brown',
        imgSrc: 'images/maleblackbrown.png',
        imgAlt: 'A man with black hair and brown eyes'
    },
    {
        id: 21,
        name: 'Irving',
        gender: 'male',
        hair: 'black',
        eyes: 'green',
        imgSrc: 'images/maleblackgreen.png',
        imgAlt: 'A man with black hair and green eyes'
    },
    {
        id: 22,
        name: 'James',
        gender: 'male',
        hair: 'brown',
        eyes: 'blue',
        imgSrc: 'images/malebrownblue.png',
        imgAlt: 'A man with brown hair and blue eyes'
    },
    {
        id: 23,
        name: 'Kris',
        gender: 'male',
        hair: 'brown',
        eyes: 'green',
        imgSrc: 'images/malebrowngreen.png',
        imgAlt: 'A man with brown hair and green eyes'
    },
    {
        id: 2,
        name: 'Luke',
        gender: 'male',
        hair: 'brown',
        eyes: 'brown',
        imgSrc: 'images/malebrownbrown.png',
        imgAlt: 'A man with brown hair and brown eyes'
    },
];

const board = document.querySelector('#guess-who-board');
guessPeople.forEach(person => {
    const article = document.createElement('article');
    article.className = 'person';

    let html = `
        <img src= ${person.imgSrc} alt=${person.imgAlt}>
        <p>${person.name}</p>
    `
    article.innerHTML += html;
    board.appendChild(article);
});
const type = document.querySelector("#type");
const hair = document.querySelector("#hair");
const eyes = document.querySelector("#eyes");
const gender = document.querySelector("#gender");
const names = document.querySelector("#name");
const hairContainer = document.querySelector("#hairContainer");
const eyeContainer = document.querySelector("#eyeContainer");
const genderContainer = document.querySelector("#genderContainer");
const nameContainer = document.querySelector("#nameContainer");

let answer = -1;
document.querySelector('#start').addEventListener("click", function(){
    answer = Math.floor(Math.random() * 25);
    document.getElementById("startText").innerHTML = "Select an attibute to eliminate or choose a name to guess";
});

function updateAttribute() {
    const value = type.value;

    if(value === 'hair'){
        hairContainer.hidden = false;
        eyeContainer.hidden = true;
        genderContainer.hidden = true;
        nameContainer.hidden = true;
    }else if(value === 'eyes'){
        eyeContainer.hidden = false;
        hairContainer.hidden = true;
        genderContainer.hidden = true;
        nameContainer.hidden = true;
    }else if(value === 'gender'){
        genderContainer.hidden = false;
        hairContainer.hidden = true;
        eyeContainer.hidden = true;
        nameContainer.hidden = true;
    }else if(value === 'name'){
        nameContainer.hidden = false;
        hairContainer.hidden = true;
        eyeContainer.hidden = true;
        genderContainer.hidden = true; 
    }else{
        hairContainer.hidden = true;
        eyeContainer.hidden = true;
        genderContainer.hidden = true;
        nameContainer.hidden = true;
    }
}

type.addEventListener("change", updateAttribute);
updateAttribute();


//I'll be honest, I think I bit off more than I can chew and I can't figure out how to change any of the names to red or 
//the image to a lower opacity when a person gets eliminated. I also couldn't quite figure out how if I was filtering
//the correct people during the game when nothing seemed to be happening when I tried guessing. 
function wrongGuess(num){
    guessPeople[num].name = '<span style="color:red">' + guessPeople[num].name + '</span>';
}

function guess(){
    const hairColor = hair.value;
    const eyeColor = eyes.value;
    const genderValue = gender.value;
    const nameValue = names.value;
    let results = [];

    if(hairColor != ""){
        if(hairColor === guessPeople.at(answer).hair){
            results = guessPeople.filter(function(person){
                return person.hair != hairColor;
            })
            results.forEach(result=>{
                wrongGuess(result.id);
            });
        }else if(hairColor != guessPeople.at(answer).hair){
            results = guessPeople.filter(function(person){
                return person.hair == hairColor;
            })
        }
    }else if(eyeColor != ""){

    }else if(genderValue != ""){

    }else if(nameValue != ""){

    }else{

    }
}