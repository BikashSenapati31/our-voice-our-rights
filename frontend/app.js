const apiBase = "https://our-voice-api.onrender.com/api";

const langMap = {
  en: {
    title: "Our Voice, Our Rights",
    intro: "Select your district to see MGNREGA performance.",
    fetch: "Fetch Data",
    made: "Made with ❤️ for Odisha",
  },
  or: {
    title: "ଆମ ଶବ୍ଦ, ଆମ ଅଧିକାର",
    intro: "ଜିଲ୍ଲା ବାଛନ୍ତୁ ଏବଂ ଏମଜିଏନଆରଇଜିଏ ଫଳାଫଳ ଦେଖନ୍ତୁ।",
    fetch: "ତଥ୍ୟ ଆଣନ୍ତୁ",
    made: "ଓଡ଼ିଶା ପାଇଁ ସ୍ନେହର ସହିତ",
  },
};

document.getElementById("fetchBtn").addEventListener("click", async () => {
  const district = document.getElementById("districtSelect").value;
  const resultDiv = document.getElementById("result");
  if (!district) {
    resultDiv.innerHTML = "<p>Please select a district.</p>";
    return;
  }

  try {
    const res = await fetch(`${apiBase}/district/${district}`);
    const data = await res.json();

    if (!data.length) {
      resultDiv.innerHTML = "<p>No data found.</p>";
      return;
    }

    const latest = data[0];
    resultDiv.innerHTML = `
      <h3>${latest.district}</h3>
      <p><b>Year:</b> ${latest.year}</p>
      <p><b>Households Worked:</b> ${latest.households_worked}</p>
      <p><b>Total Persondays:</b> ${latest.total_persondays}</p>
    `;
  } catch (err) {
    resultDiv.innerHTML = "<p>Error fetching data.</p>";
  }
});

document.getElementById("langSelector").addEventListener("change", (e) => {
  const lang = e.target.value;
  document.getElementById("title").innerText = langMap[lang].title;
  document.getElementById("intro").innerText = langMap[lang].intro;
  document.getElementById("fetchBtn").innerText = langMap[lang].fetch;
  document.querySelector("footer p").innerText = langMap[lang].made;
});
