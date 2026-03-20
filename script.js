console.log('lets write javascript')

async function getsongs(){
    let a = await fetch("http://127.0.0.1:3000/.songs/")

    let response = await a.text();
     console.log(response)
     let div = document.createElement("div")
     div.innerHTML = response;
     let as = div.getElementsByTagName("a")
    let songs = []
    for (let index = 0; index < as.length; index++) {
        const element = as[index];
        if(element.href.endsWith("mp3")){
            songs.push(element.href)
        }
        
    }
    return songs

}
async function main(){
    let songs = await getsongs()
    console.log(songs)
let songUL = document.querySelector(".songlist").getElementsByTagName("ul")[0];
songUL.innerHTML = ""; // Clear existing hardcoded li

    let audio = new Audio();
    for (const song of songs){
        // Extract only the file name from the URL
        let songName = song.split("/").pop().replaceAll("%20", " ");
         let li = document.createElement("li");

        // Create full .lheading block
        let lheading = document.createElement("div");
        lheading.className = "lheading";

        // Song icon
        let musicIcon = document.createElement("img");
        musicIcon.src = "music.svg";

        // Song name
        let nameDiv = document.createElement("div");
        nameDiv.textContent = songName;

        // Artist name placeholder (you can enhance this later)
        let artistDiv = document.createElement("div");
        artistDiv.textContent = "Unknown Artist";

        // "Play now" text
        let playTextDiv = document.createElement("div");
        playTextDiv.textContent = "Play Now";

        // Play button
        let playIcon = document.createElement("img");
        playIcon.src = "playbutton.svg";
        playIcon.className = "lheadingi";
        playIcon.style.cursor = "pointer";

        // Add click functionality
        playIcon.addEventListener("click", () => {
            audio.src = song;
            audio.play();
            console.log("Now playing:", songName);
        });

        // Append all children to .lheading
        lheading.appendChild(musicIcon);
        lheading.appendChild(nameDiv);
        lheading.appendChild(artistDiv);
        lheading.appendChild(playTextDiv);
        lheading.appendChild(playIcon);

        // Append .lheading to <li>
        li.appendChild(lheading);

        // Append <li> to <ul>
        songUL.appendChild(li);
    }

    
    //     songUL.innerHTML += `<li>${songName}</li>`;
    // }
}
   
    // var audio = new Audio(songs[0]);
// audio.play();

audio.addEventListener("loaded data" , ()=>{

    console.log(audio.duration, audio.currentsrc , audio.currenttime)
}
)

    main();