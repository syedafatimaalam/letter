const button = document.getElementById("openButton");

const envelope = document.getElementById("envelope");

const letter = document.getElementById("letter");

const typedText = document.getElementById("typedText");

const message =
`hehehehe 
i don't even know where to begin because when i read ur message yesterday,, my heart fluttered.
i think whatever happened between us and how we met,, got connected is indeed a miracle because two years
ago i never thought that i would meet someone like you. i nvr thought that i would meet someone who would make me feel so special and loved.
you are truly one of a kind and im so grateful to have you in my life. you listen to my dumb, silly, everyday stories and nvr fail to make me laugh.
whenever i ask u for a call, ur always downnnn thats something i lovvveeee. fall 2025 was the start of something magical and i will forever cherish the memories we make.
and thats what makes u my type asw hehehehehe.
youre so sweet n kind with everything u do and i admire u for that so much cus i wanna be like uuuuu.. ur so cool that i look at u from afar and wonder how did i ever get so lucky to have someone like u in my life.
i love how we can talk about anything and everything and how we be our own little world when we are together.
ur such a great person that i hate when u feel so lowly about urself because u deserve all the love and happiness in the world.
i hope this tiny letter reminds u of us n our frenship and the cutest gift u gave me.
also u said when we met on monday 'agr larai hogayi tou' upon the discussion of fyp groups which i kept thinking about for days but then i came to a 
conclusion that 'larai' doesnt happen if both parties r ready to sit down n solve this matter if even one person isnt ready, then ofc theres end to that relationship.
i had a first hand experience of this from my past frenship when i was ready to sort stuff out but the other person wasnt ready at all whih ended to a fall out
so yea... if ur putting in the effort n u really wanna be together, then nothing can really apart us
so yaaaa.. ill keep rooting out for u always ofc but i hope u come to me n let me know if i upset u in any way or if i hurt u in any way because i would never want to do that to u.
i love u so much and i hope we can continue to grow together for a long long time heheheh`;

button.addEventListener("click", function(){

    envelope.style.display="none";

    button.style.display="none";

    letter.classList.remove("hidden");

    typeWriter();

});

let index = 0;

function typeWriter(){

    if(index < message.length){

        typedText.innerHTML += message.charAt(index);

        index++;

        setTimeout(typeWriter,40);

    }

}

const hearts = document.getElementById("hearts");

setInterval(() => {

    const heart = document.createElement("div");

    heart.classList.add("heart");

    heart.innerHTML = "💖";

    heart.style.left = Math.random() * 100 + "vw";

    heart.style.fontSize = (20 + Math.random() * 30) + "px";

    hearts.appendChild(heart);

    setTimeout(() => {

        heart.remove();

    }, 8000);

}, 400);