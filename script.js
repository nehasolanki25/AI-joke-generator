const jokeBtn = document.getElementById("jokeBtn");
const jokeText = document.getElementById("jokeText");

const getJoke = async () => {

  jokeText.innerText = "Loading joke's...";
  
  try {
    const response = await fetch(
        "https://official-joke-api.appspot.com/random_joke"
    );

    const data = await response.json();

    jokeText.innerText = `
    ${data.setup}
      😂${data.punchline}
      `;
  } 
  catch (error) 
  {
    jokeText.innerText ="Faild to load joke!";
  }

};

jokeBtn.addEventListener("click", getJoke);