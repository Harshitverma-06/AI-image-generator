const API_KEY = "543cafb2b7530c34cdcf8eb3a7b05f3b953557595962017985a9c58e8d0ef2eee85ddba7df22d4e90f8a62e77ecec652";
const loader = document.querySelector(".loading");
const ThemeImage = document.querySelector(".themeImage")
const NoPrompt = document.createElement("div")


async function generateImage() {
  const prompt = document.getElementById("prompt").value;
  NoPrompt.textContent = ""
  if (!prompt) {
    NoPrompt.textContent = "Please describe the image you would like to generate.";
    NoPrompt.classList.add("No-prompt")
    document.getElementById("result").appendChild(NoPrompt)
  }
  else {
    document.getElementById("result").innerHTML = ""
    loader.style.display = "block";
    const form = new FormData();
    form.append("prompt", prompt);
    try {
      const res = await fetch("https://clipdrop-api.co/text-to-image/v1", {
        method: "POST",
        headers: { "x-api-key": API_KEY },
        body: form,
      });
      
      if (!res.ok)
        throw new Error(`<div class="error">Image generation Failed</div>`);
      
      const blob = await res.blob();
      const imageURL = URL.createObjectURL(blob);
      
      loader.style.display = "none";
      document.getElementById("result").innerHTML = `
      <div class="image-box" id="image-container">
      <div class="function-btns">
      <button class="download-btn" onclick="downloadImage('${imageURL}')"><i class="fa-solid fa-download"></i></button>
      <button class="delete-btn" onclick="deleteImage()"><i class="fa-solid fa-trash"></i></button>
      </div>
      <img id="generated-image" src="${imageURL}" >
      </div>
      `;
      document.querySelector("#prompt").value = "";
  } catch (err) {
    loader.style.display = "none";
    document.getElementById(
      "result"
    ).innerHTML = `<div class="error">${err.message}</div>`;
    console.log(err);
  }
  }
}


function downloadImage(URL) {
  const a = document.createElement("a");
  a.href = URL;
  a.download = "AI_Generated_image.png";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
}


function deleteImage() {
  document.getElementById("result").innerHTML = "";
  document.querySelector("#prompt").value = "";
}


function switchTheme() {
  document.body.classList.toggle("dark-theme");
  if(document.body.classList.contains("dark-theme")) {
    ThemeImage.src = "sun.png";
    document.body.style.backgroundImage = "url(GradientWaveArt.png)"
  } else {
    ThemeImage.src = "moon.png"
    document.body.style.backgroundImage  = "url(GradientWaveArtWhite.png)"
  }
}
