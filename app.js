/* =========================================
   MEDICINAL PLANTS EXPLORER
   COMPLETE JAVASCRIPT
========================================= */


/* =========================================
   1. MODEL SETTINGS
========================================= */

const MODEL_URL =
"https://teachablemachine.withgoogle.com/models/j0LiEqAHw/";

let model = null;
let currentPlant = null;
let currentImage = null;
let cameraStream = null;


/* =========================================
   2. PLANT DATABASE
========================================= */

const PLANTS = [

{
name:"Tulsi",
aliases:["holy basil","ocimum tenuiflorum"],
scientific:"Ocimum tenuiflorum",
emoji:"🌿",
overview:"Tulsi, also known as Holy Basil, is an aromatic herb widely grown in India.",
characteristics:"It has green or purple leaves, a pleasant aroma and small flowers arranged on spikes.",
origin:"Indian subcontinent",
uses:"Traditionally used in herbal preparations and commonly grown in home gardens.",
facts:"Tulsi is often called the Queen of Herbs."
},

{
name:"Neem",
aliases:["azadirachta indica"],
scientific:"Azadirachta indica",
emoji:"🌳",
overview:"Neem is a well-known evergreen tree found widely across India.",
characteristics:"It has a broad crown, compound leaves, small white flowers and olive-like fruits.",
origin:"Indian subcontinent",
uses:"Traditionally used in personal-care products, gardening and agricultural preparations.",
facts:"Neem is sometimes called the Village Pharmacy."
},

{
name:"Aloe Vera",
aliases:["aloe","aloe barbadensis"],
scientific:"Aloe barbadensis miller",
emoji:"🪴",
overview:"Aloe Vera is a succulent plant known for the clear gel found inside its thick leaves.",
characteristics:"It has fleshy, pointed leaves arranged in a rosette.",
origin:"Arabian Peninsula",
uses:"Its gel is commonly used in cosmetic and personal-care products.",
facts:"Aloe Vera stores water in its thick leaves."
},

{
name:"Mint",
aliases:["pudina","mentha"],
scientific:"Mentha",
emoji:"🌱",
overview:"Mint is an aromatic herb widely used in cooking, beverages and traditional herbal preparations.",
characteristics:"It has green, fragrant leaves and square stems.",
origin:"Europe and Asia",
uses:"Commonly used as a culinary herb and in refreshing drinks.",
facts:"Mint belongs to the Lamiaceae family."
},

{
name:"Turmeric",
aliases:["haldi","curcuma longa"],
scientific:"Curcuma longa",
emoji:"🟠",
overview:"Turmeric is a tropical plant whose underground rhizome is widely used as a spice.",
characteristics:"It has broad green leaves and underground orange-yellow rhizomes.",
origin:"Indian subcontinent and Southeast Asia",
uses:"Used in cooking, traditional preparations and natural colouring.",
facts:"Its yellow colour comes mainly from curcuminoids."
},

{
name:"Garlic",
aliases:["allium sativum","lahsun"],
scientific:"Allium sativum",
emoji:"🧄",
overview:"Garlic is a bulb-producing plant widely used around the world as a food ingredient.",
characteristics:"It has narrow leaves and an underground bulb made up of several cloves.",
origin:"Central Asia",
uses:"Commonly used as a spice and flavouring ingredient.",
facts:"Garlic belongs to the same plant family as onions."
},

{
name:"Curry Leaf",
aliases:["curry leaves","murraya koenigii","kadi patta"],
scientific:"Murraya koenigii",
emoji:"🍃",
overview:"Curry Leaf is a small tropical tree whose aromatic leaves are widely used in Indian cooking.",
characteristics:"It has compound leaves made up of several small leaflets.",
origin:"Indian subcontinent",
uses:"Its leaves are commonly used for seasoning dishes.",
facts:"Curry leaves release their aroma when added to hot oil."
},

{
name:"Rosemary",
aliases:["salvia rosmarinus","rosmarinus officinalis"],
scientific:"Salvia rosmarinus",
emoji:"🌿",
overview:"Rosemary is an aromatic evergreen herb commonly used in cooking and gardening.",
characteristics:"It has narrow, needle-like leaves and small flowers.",
origin:"Mediterranean region",
uses:"Used as a culinary herb and in fragrances.",
facts:"Rosemary can grow as a small woody shrub."
},

{
name:"Lavender",
aliases:["lavandula"],
scientific:"Lavandula",
emoji:"💜",
overview:"Lavender is an aromatic flowering plant known for its purple flowers.",
characteristics:"It has narrow grey-green leaves and clusters of purple flowers.",
origin:"Mediterranean region",
uses:"Commonly used in perfumes, fragrances and soaps.",
facts:"Lavender attracts bees and butterflies."
},

{
name:"Chamomile",
aliases:["matricaria chamomilla"],
scientific:"Matricaria chamomilla",
emoji:"🌼",
overview:"Chamomile is a flowering herb known for its small daisy-like flowers.",
characteristics:"It has delicate leaves, white petals and a yellow central flower head.",
origin:"Europe and Western Asia",
uses:"Traditionally used in herbal infusions and aromatic products.",
facts:"Chamomile flowers look similar to small daisies."
},

{
name:"Amla",
aliases:["indian gooseberry","phyllanthus emblica"],
scientific:"Phyllanthus emblica",
emoji:"🟢",
overview:"Amla is a tree that produces greenish-yellow fruits with a sour taste.",
characteristics:"It has small leaves and round greenish fruits.",
origin:"Indian subcontinent",
uses:"The fruit is widely used in food products, pickles and traditional preparations.",
facts:"Amla fruit is naturally rich in vitamin C."
},

{
name:"Brahmi",
aliases:["bacopa monnieri","water hyssop"],
scientific:"Bacopa monnieri",
emoji:"🌱",
overview:"Brahmi is a small creeping herb that commonly grows in wet environments.",
characteristics:"It has small fleshy leaves and delicate flowers.",
origin:"Indian subcontinent and other tropical regions",
uses:"Traditionally included in herbal preparations.",
facts:"Brahmi can grow near ponds."
},

{
name:"Moringa",
aliases:["drumstick tree","moringa oleifera","sahjan"],
scientific:"Moringa oleifera",
emoji:"🌳",
overview:"Moringa is a fast-growing tree known for its nutritious leaves and long seed pods.",
characteristics:"It has compound leaves, white flowers and long narrow pods.",
origin:"Indian subcontinent",
uses:"Its leaves and pods are commonly used as food.",
facts:"Moringa is sometimes called the Drumstick Tree."
},

{
name:"Lemongrass",
aliases:["cymbopogon","lemon grass"],
scientific:"Cymbopogon citratus",
emoji:"🌾",
overview:"Lemongrass is a tropical grass known for its fresh lemon-like fragrance.",
characteristics:"It grows in dense clumps with long narrow leaves.",
origin:"South and Southeast Asia",
uses:"Commonly used in herbal teas, cooking and fragrances.",
facts:"Its leaves release a lemon-like scent."
},

{
name:"Eucalyptus",
aliases:["nilgiri","eucalyptus globulus"],
scientific:"Eucalyptus globulus",
emoji:"🌳",
overview:"Eucalyptus is a group of trees known for their aromatic leaves and tall growth.",
characteristics:"Many species have long leaves and a characteristic fragrance.",
origin:"Australia",
uses:"Its wood is used in several industries and its aromatic oil in commercial products.",
facts:"Many eucalyptus species are fast-growing evergreen trees."
},

{
name:"Cinnamon",
aliases:["dalchini","cinnamomum verum"],
scientific:"Cinnamomum verum",
emoji:"🟤",
overview:"Cinnamon is a spice obtained from the inner bark of certain trees.",
characteristics:"It is an evergreen tree with aromatic leaves and bark.",
origin:"Sri Lanka and South Asia",
uses:"Widely used as a spice in food, desserts and beverages.",
facts:"Cinnamon sticks are made from dried inner bark."
},

{
name:"Clove",
aliases:["syzygium aromaticum","laung"],
scientific:"Syzygium aromaticum",
emoji:"🌸",
overview:"Clove is an aromatic spice obtained from the dried flower buds of a tropical tree.",
characteristics:"It has glossy leaves and small flower buds.",
origin:"Maluku Islands, Indonesia",
uses:"Used in cooking, fragrances and products containing clove oil.",
facts:"Cloves are actually dried flower buds."
},

{
name:"Hibiscus",
aliases:["china rose","hibiscus rosa sinensis","gudhal"],
scientific:"Hibiscus rosa-sinensis",
emoji:"🌺",
overview:"Hibiscus is a flowering shrub widely grown in tropical gardens.",
characteristics:"It has broad green leaves and large colourful flowers.",
origin:"Tropical Asia",
uses:"Its flowers are used for decoration and in some personal-care preparations.",
facts:"Hibiscus flowers attract butterflies."
},

{
name:"Gotu Kola",
aliases:["centella asiatica","mandukaparni"],
scientific:"Centella asiatica",
emoji:"🍀",
overview:"Gotu Kola is a small creeping herb commonly found in moist environments.",
characteristics:"It has rounded fan-shaped leaves and small flowers.",
origin:"Asia",
uses:"Traditionally included in herbal preparations.",
facts:"Gotu Kola spreads through creeping stems."
}

];


/* =========================================
   3. ELEMENT HELPER
========================================= */

const $ = id => document.getElementById(id);


/* =========================================
   4. LIGHT AND DARK MODE
========================================= */

const themeToggle = $("themeToggle");

function applyTheme(theme) {

    document.body.classList.toggle(
        "dark",
        theme === "dark"
    );

    if (themeToggle) {

        themeToggle.textContent =
            theme === "dark"
            ? "☀️ Light Mode"
            : "🌙 Dark Mode";

    }

    localStorage.setItem("plantTheme", theme);

}

applyTheme(
    localStorage.getItem("plantTheme") || "light"
);

themeToggle?.addEventListener("click", () => {

    const newTheme =
        document.body.classList.contains("dark")
        ? "light"
        : "dark";

    applyTheme(newTheme);

});


/* =========================================
   5. PLANT OF THE DAY
========================================= */

function showPlantOfTheDay() {

    const dailyPlant = $("dailyPlant");

    if (!dailyPlant) return;

    const start = new Date(
        new Date().getFullYear(), 0, 0
    );

    const day = Math.floor(
        (new Date() - start) / 86400000
    );

    const plant = PLANTS[day % PLANTS.length];

    dailyPlant.innerHTML = `

        <div class="daily-plant-content">

            <div class="daily-plant-emoji">
                ${plant.emoji}
            </div>

            <h3>${plant.name}</h3>

            <p><i>${plant.scientific}</i></p>

            <p>${plant.overview}</p>

            <p>
                <strong>Did you know?</strong>
                ${plant.facts}
            </p>

        </div>

    `;

}

showPlantOfTheDay();


/* =========================================
   6. FIND PLANT
========================================= */

function normalizeText(text) {

    return String(text || "")
        .toLowerCase()
        .replace(/[_-]/g, " ")
        .replace(/[^\w\s]/g, "")
        .replace(/\s+/g, " ")
        .trim();

}


function findPlant(label) {

    const value = normalizeText(label);

    return PLANTS.find(plant => {

        const names = [
            plant.name,
            plant.scientific,
            ...plant.aliases
        ];

        return names.some(name => {

            const normalized = normalizeText(name);

            return value === normalized ||
                value.includes(normalized) ||
                normalized.includes(value);

        });

    });

}


/* =========================================
   7. DISPLAY PLANT INFORMATION
========================================= */

let currentPlant = null;

function displayPlant(plant) {

    if (!plant) return;

    currentPlant = plant;

    const informationSection =
        $("informationSection");

    const information =
        $("information");

    if (!information) return;

    informationSection?.classList.remove("hidden");

    information.innerHTML = `

        <div class="plant-information">

            <div class="plant-heading">

                <span class="plant-emoji">
                    ${plant.emoji}
                </span>

                <div>
                    <h2>${plant.name}</h2>
                    <p><i>${plant.scientific}</i></p>
                </div>

            </div>

            <div class="info-item">
                <h3>🌿 Overview</h3>
                <p>${plant.overview}</p>
            </div>

            <div class="info-item">
                <h3>🔍 Characteristics</h3>
                <p>${plant.characteristics}</p>
            </div>

            <div class="info-item">
                <h3>🌍 Origin</h3>
                <p>${plant.origin}</p>
            </div>

            <div class="info-item">
                <h3>🌱 Traditional Uses</h3>
                <p>${plant.uses}</p>
            </div>

            <div class="info-item">
                <h3>💡 Interesting Facts</h3>
                <p>${plant.facts}</p>
            </div>

            <p class="plant-disclaimer">
                Educational information only. Traditional uses
                do not establish that a plant can treat or cure
                a health condition.
            </p>

        </div>

    `;

    speakPlantInformation();

    informationSection.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

}


/* =========================================
   8. VOICE NARRATION
========================================= */

function speakPlantInformation() {

    if (!currentPlant) return;

    if (!("speechSynthesis" in window)) {

        const status = $("voiceStatus");

        if (status) {
            status.textContent =
                "Voice narration is not supported.";
        }

        return;

    }

    speechSynthesis.cancel();

    const text = `
        ${currentPlant.name}.
        Scientific name: ${currentPlant.scientific}.
        Overview: ${currentPlant.overview}.
        Characteristics: ${currentPlant.characteristics}.
        Origin: ${currentPlant.origin}.
        Traditional uses: ${currentPlant.uses}.
        Interesting facts: ${currentPlant.facts}.
    `;

    const utterance =
        new SpeechSynthesisUtterance(text);

    utterance.lang = "en-IN";
    utterance.rate = 0.9;

    const voices = speechSynthesis.getVoices();

    const voice = voices.find(v =>
        v.lang === "en-IN"
    );

    if (voice) {
        utterance.voice = voice;
    }

    utterance.onstart = () => {
        const status = $("voiceStatus");
        if (status) status.textContent =
            "🔊 Reading information...";
    };

    utterance.onend = () => {
        const status = $("voiceStatus");
        if (status) status.textContent =
            "Narration completed.";
    };

    speechSynthesis.speak(utterance);

}

$("speakInformation")?.addEventListener(
    "click",
    speakPlantInformation
);

$("pauseVoice")?.addEventListener("click", () => {
    speechSynthesis.pause();
});

$("resumeVoice")?.addEventListener("click", () => {
    speechSynthesis.resume();
});

$("stopVoice")?.addEventListener("click", () => {

    speechSynthesis.cancel();

    const status = $("voiceStatus");

    if (status) {
        status.textContent = "Narration stopped.";
    }

});


/* =========================================
   9. COPY INFORMATION
========================================= */

$("copy")?.addEventListener("click", async () => {

    const copyStatus = $("copyStatus");

    if (!currentPlant) {

        if (copyStatus) {
            copyStatus.textContent =
                "Identify a plant first.";
        }

        return;
    }

    const text = `
${currentPlant.name}

Scientific Name:
${currentPlant.scientific}

Overview:
${currentPlant.overview}

Characteristics:
${currentPlant.characteristics}

Origin:
${currentPlant.origin}

Traditional Uses:
${currentPlant.uses}

Interesting Facts:
${currentPlant.facts}
`;

    try {

        await navigator.clipboard.writeText(text);

        if (copyStatus) {
            copyStatus.textContent =
                "✅ Information copied!";
        }

    } catch (error) {

        if (copyStatus) {
            copyStatus.textContent =
                "Unable to copy information.";
        }

    }

});


/* =========================================
   10. TEACHABLE MACHINE AI
========================================= */

let model = null;
let currentImage = null;

const classifyButton = $("classify");
const categoryStatus = $("categoryStatus");
const predictions = $("predictions");


async function loadModel() {

    if (categoryStatus) {
        categoryStatus.textContent =
            "Loading AI model...";
    }

    try {

        model = await tmImage.load(
            MODEL_URL + "model.json",
            MODEL_URL + "metadata.json"
        );

        if (categoryStatus) {
            categoryStatus.textContent =
                "✅ AI model ready. Upload a plant image.";
        }

    } catch (error) {

        console.error("Model loading error:", error);

        if (categoryStatus) {
            categoryStatus.textContent =
                "Unable to load AI model. Check your internet connection.";
        }

    }

}

const MODEL_URL =
"https://teachablemachine.withgoogle.com/models/j0LiEqAHw/";

loadModel();


/* =========================================
   11. IMAGE UPLOAD
========================================= */

$("file")?.addEventListener("change", event => {

    const file = event.target.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {

        categoryStatus.textContent =
            "Please select an image.";

        return;

    }

    const reader = new FileReader();

    reader.onload = event => {

        currentImage = new Image();

        currentImage.onload = () => {

            $("preview").src = event.target.result;

            $("previewBox").classList.remove("hidden");

            if (classifyButton) {
                classifyButton.disabled = false;
            }

            categoryStatus.textContent =
                "Image ready. Click Identify Plant.";

        };

        currentImage.src = event.target.result;

    };

    reader.readAsDataURL(file);

});


/* =========================================
   12. REMOVE IMAGE
========================================= */

$("remove")?.addEventListener("click", () => {

    currentImage = null;

    $("file").value = "";

    $("preview").src = "";

    $("previewBox").classList.add("hidden");

    classifyButton.disabled = true;

    predictions.innerHTML = "";

    categoryStatus.textContent =
        "Upload another plant image.";

});


/* =========================================
   13. AI CLASSIFICATION
========================================= */

async function classifyPlant() {

    if (!model) {

        categoryStatus.textContent =
            "Please wait. AI model is loading.";

        return;

    }

    if (!currentImage) {

        categoryStatus.textContent =
            "Please upload or capture an image.";

        return;

    }

    classifyButton.disabled = true;
    classifyButton.textContent = "Identifying...";

    categoryStatus.textContent =
        "🔍 Analysing image...";

    predictions.innerHTML = "";

    try {

        const results =
            await model.predict(currentImage);

        results.sort((a, b) =>
            b.probability - a.probability
        );

        displayPredictions(results);

        const best = results[0];

        const confidence =
            best.probability * 100;

        if (confidence < 50) {

            categoryStatus.textContent =
                "⚠️ Not confident enough. Try another clear image.";

            return;

        }

        const plant = findPlant(best.className);

        if (!plant) {

            categoryStatus.textContent =
                "AI identified " + best.className +
                ", but information is unavailable.";

            return;

        }

        categoryStatus.textContent =
            `✅ Identified: ${plant.name} (${confidence.toFixed(1)}%)`;

        displayPlant(plant);

    } catch (error) {

        console.error(error);

        categoryStatus.textContent =
            "Identification failed. Please try again.";

    } finally {

        classifyButton.disabled = false;
        classifyButton.textContent =
            "🔍 Identify Plant";

    }

}

classifyButton?.addEventListener(
    "click",
    classifyPlant
);


/* =========================================
   14. PREDICTION RESULTS
========================================= */

function displayPredictions(results) {

    predictions.innerHTML =
        "<h3>AI Prediction Results</h3>";

    results.slice(0, 5).forEach(result => {

        const percentage =
            (result.probability * 100).toFixed(1);

        const row =
            document.createElement("div");

        row.className = "prediction-item";

        row.innerHTML = `

            <div class="prediction-heading">
                <span>${result.className}</span>
                <strong>${percentage}%</strong>
            </div>

            <div class="prediction-track">
                <div class="prediction-fill"
                     style="width:${percentage}%">
                </div>
            </div>

        `;

        predictions.appendChild(row);

    });

}


/* =========================================
   15. CAMERA
========================================= */

let cameraStream = null;

async function openCamera() {

    try {

        cameraStream =
            await navigator.mediaDevices.getUserMedia({
                video: {
                    facingMode: "environment"
                },
                audio: false
            });

        $("cameraVideo").srcObject = cameraStream;

        $("cameraBox").classList.remove("hidden");

        categoryStatus.textContent =
            "Camera started. Capture a plant photo.";

    } catch (error) {

        console.error(error);

        categoryStatus.textContent =
            "Camera permission denied or unavailable.";

    }

}


function closeCamera() {

    if (cameraStream) {

        cameraStream.getTracks().forEach(track => {
            track.stop();
        });

        cameraStream = null;

    }

    if ($("cameraVideo")) {
        $("cameraVideo").srcObject = null;
    }

    $("cameraBox")?.classList.add("hidden");

}


function takePhoto() {

    const video = $("cameraVideo");
    const canvas = $("cameraCanvas");

    if (!video.videoWidth) {

        categoryStatus.textContent =
            "Camera is not ready. Please wait.";

        return;

    }

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    const context = canvas.getContext("2d");

    context.drawImage(
        video,
        0,
        0,
        canvas.width,
        canvas.height
    );

    const imageData =
        canvas.toDataURL("image/jpeg");

    currentImage = new Image();

    currentImage.onload = () => {

        $("preview").src = imageData;

        $("previewBox").classList.remove("hidden");

        classifyButton.disabled = false;

        categoryStatus.textContent =
            "Photo captured. Click Identify Plant.";

        closeCamera();

    };

    currentImage.src = imageData;

}

$("startCamera")?.addEventListener("click", openCamera);

$("stopCamera")?.addEventListener("click", closeCamera);

$("capturePhoto")?.addEventListener("click", takePhoto);


/* =========================================
   16. DISEASE EXPLORER
========================================= */

const diseaseInput = $("diseaseInput");
const searchDisease = $("searchDisease");
const diseaseResults = $("diseaseResults");


const DISEASE_PLANTS = [

{
keywords:["cold","common cold","cough","throat"],
topic:"Cold and Cough",
plants:["Tulsi","Mint"]
},

{
keywords:["indigestion","digestion","digestive","stomach"],
topic:"Digestive Health",
plants:["Mint","Chamomile"]
},

{
keywords:["skin","skin irritation","skin care","dry skin"],
topic:"Skin Care",
plants:["Aloe Vera","Neem"]
},

{
keywords:["inflammation","inflammatory"],
topic:"Inflammation Research",
plants:["Turmeric","Clove"]
},

{
keywords:["oral hygiene","mouth health","dental","teeth","mouth"],
topic:"Oral Hygiene",
plants:["Neem","Clove"]
},

{
keywords:["diabetes","blood sugar","blood glucose"],
topic:"Blood Sugar Research",
plants:["Cinnamon","Turmeric"]
},

{
keywords:["stress","relaxation","sleep","calm"],
topic:"Relaxation Research",
plants:["Chamomile","Lavender"]
}

];


function searchDiseasePlants() {

    if (!diseaseInput || !diseaseResults) return;

    const query =
        normalizeText(diseaseInput.value);

    diseaseResults.innerHTML = "";

    if (!query) {

        diseaseResults.innerHTML = `
            <div class="disease-result-card">
                <h3>Enter a health condition</h3>
                <p>Please type a topic before searching.</p>
            </div>
        `;

        return;

    }

    const matches = DISEASE_PLANTS.filter(item => {

        return item.keywords.some(keyword => {

            const key = normalizeText(keyword);

            return query === key ||
                   query.includes(key) ||
                   key.includes(query);

        });

    });

    if (matches.length === 0) {

        diseaseResults.innerHTML = `
            <div class="disease-result-card">
                <h3>🔍 No matching topic found</h3>

                <p>
                    Try searching for Cold, Cough, Digestion,
                    Skin Care, Inflammation, Oral Hygiene,
                    Diabetes, Stress or Sleep.
                </p>
            </div>
        `;

        return;

    }

    matches.forEach(topic => {

        const card =
            document.createElement("div");

        card.className = "disease-result-card";

        const heading =
            document.createElement("h3");

        heading.textContent =
            "🌿 " + topic.topic;

        card.appendChild(heading);

        topic.plants.forEach(plantName => {

            const plant = PLANTS.find(item =>
                item.name.toLowerCase() ===
                plantName.toLowerCase()
            );

            if (!plant) return;

            const plantCard =
                document.createElement("div");

            plantCard.className = "disease-plant";

            const title =
                document.createElement("h4");

            title.textContent =
                plant.emoji + " " + plant.name;

            const scientific =
                document.createElement("p");

            scientific.textContent =
                plant.scientific;

            const overview =
                document.createElement("p");

            overview.textContent =
                plant.overview;

            const uses =
                document.createElement("p");

            uses.textContent =
                "Traditional uses and research: " +
                plant.uses;

            plantCard.appendChild(title);
            plantCard.appendChild(scientific);
            plantCard.appendChild(overview);
            plantCard.appendChild(uses);

            card.appendChild(plantCard);

        });

        diseaseResults.appendChild(card);

    });

}


/* Attach both event listeners only when all elements exist */

if (searchDisease && diseaseInput && diseaseResults) {

    searchDisease.addEventListener(
        "click",
        searchDiseasePlants
    );

    diseaseInput.addEventListener(
        "keydown",
        event => {

            if (event.key === "Enter") {

                event.preventDefault();

                searchDiseasePlants();

            }

        }
    );

} else {

    console.error(
        "Disease Explorer HTML elements are missing."
    );

}


/* =========================================
   17. NURSERY DIRECTORY
========================================= */

const findNurseries = $("findNurseries");
const nurseryStatus = $("nurseryStatus");
const nurseryResults = $("nurseryResults");


/*
   FIXED BRDAV STARTING POINT.
   This is the full address published by the school.
*/

const FIXED_ORIGIN =
"BR DAV Public School, Barauni Refinery Township, Begusarai, Bihar 851117";


const NURSERIES = [

{
name:"Hari Om Nursery – Ship Gate",
address:"Ship Gate, Township, NH-31",
mapSearch:"Hari Om Nursery Ship Gate Township NH 31 Begusarai Bihar 851117"
},

{
name:"Hari Om Nursery – Makardahi",
address:"Refinery Township Road, near Makardahi",
mapSearch:"Hari Om Nursery Refinery Township Road Makardahi Begusarai Bihar 851134"
},

{
name:"Sumitra Nursery – Head Branch",
address:"Mergang, near Barauni IOC Township",
mapSearch:"Sumitra Nursery Head Branch Mergang near Barauni IOC Township Begusarai Bihar"
},

{
name:"Sumitra Nursery – Singhaul Dih",
address:"Singhaul Dih",
mapSearch:"Sumitra Nursery Singhaul Dih Begusarai Bihar 851134"
},

{
name:"Zen Garden",
address:"Kapasiya",
mapSearch:"Zen Garden Kapasiya Begusarai Bihar"
}

];


function displayNurseries() {

    if (!nurseryResults) return;

    nurseryResults.innerHTML = "";

    NURSERIES.forEach(nursery => {

        const card =
            document.createElement("div");

        card.className = "nursery-item";

        const title =
            document.createElement("h3");

        title.textContent =
            "🪴 " + nursery.name;

        const address =
            document.createElement("p");

        address.textContent =
            nursery.address;

        const button =
            document.createElement("a");

        button.className = "direction-button";

        button.textContent =
            "📍 Get Directions";

        /*
           Fixed BRDAV origin.
           No GPS location is requested.
        */

        const mapsURL =
            "https://www.google.com/maps/dir/?api=1" +
            "&origin=" + encodeURIComponent(FIXED_ORIGIN) +
            "&destination=" + encodeURIComponent(nursery.mapSearch) +
            "&travelmode=driving";

        button.href = mapsURL;
        button.target = "_blank";
        button.rel = "noopener noreferrer";

        card.appendChild(title);
        card.appendChild(address);
        card.appendChild(button);

        nurseryResults.appendChild(card);

    });

    if (nurseryStatus) {
        nurseryStatus.textContent =
            "Showing all 5 available nursery listings.";
    }

}


findNurseries?.addEventListener(
    "click",
    displayNurseries
);


/* =========================================
   18. CLEANUP
========================================= */

window.addEventListener("beforeunload", () => {

    if (cameraStream) {

        cameraStream.getTracks().forEach(track => {
            track.stop();
        });

    }

    if ("speechSynthesis" in window) {
        speechSynthesis.cancel();
    }

});


/* =========================================
   19. INITIAL SETTINGS
========================================= */

if (classifyButton) {
    classifyButton.disabled = true;
}

console.log(
    "🌿 Medicinal Plants Explorer loaded successfully!"
);
