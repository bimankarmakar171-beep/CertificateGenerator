const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

const generateBtn = document.getElementById("generate");
const downloadBtn = document.getElementById("download");
const nameInput = document.getElementById("name");

const certificate = new Image();
certificate.src = "certificate.png";

certificate.onload = function () {
    canvas.width = certificate.width;
    canvas.height = certificate.height;

    ctx.drawImage(certificate, 0, 0);
};generateBtn.addEventListener("click", generateCertificate);

function generateCertificate() {

    const participant = nameInput.value.trim();

    if (participant === "") {
        alert("Please enter your full name.");
        return;
    }

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(certificate, 0, 0);

let fontSize = 82;

ctx.textAlign = "center";
ctx.textBaseline = "middle";

// Reduce font size automatically for long names
while (fontSize > 40) {

    ctx.font = `${fontSize}px "Dancing Script", cursive`;
    if (ctx.measureText(participant).width < 900) {
        break;
    }

    fontSize--;
}

ctx.font = `${fontSize}px "Dancing Script", cursive`;
ctx.fillStyle = "#1E3A5F";

// Shadow
ctx.shadowColor = "rgba(0,0,0,0.18)";
ctx.shadowBlur = 3;
ctx.shadowOffsetX = 1;
ctx.shadowOffsetY = 1;

// Position of the name
const x = canvas.width / 2;
const y = 810;

ctx.fillText(participant, x, y);

// Remove shadow
ctx.shadowBlur = 0;
ctx.shadowOffsetX = 0;
ctx.shadowOffsetY = 0;
}
downloadBtn.addEventListener("click", downloadCertificate);

function downloadCertificate() {

    const link = document.createElement("a");

    const participant = nameInput.value.trim().replace(/\s+/g, "_");
link.download = `${participant}_Certificate.png`;
    link.href = canvas.toDataURL("image/png");

    link.click();
}