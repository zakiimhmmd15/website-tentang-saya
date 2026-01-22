const nama = "Zaky Muhammad";
let usia = 17

let biodata = document.getElementById('biodata');   

function generateBiodata() {
    let generasi;

    if (usia >= 15 && usia <= 20) {
        generasi = "generasi remaja";
    }
    else if (usia > 21 && usia <= 30) {
        generasi = "generasi dewasa";
    }
    else if (usia > 31) {
        generasi = "generasi tua";
    }
    else {
        generasi = "generasi anak anak";
    }

    return biodata.innerHTML = generasi;
}

console.log(nama);
console.log(usia);

generateBiodata()