/* =========================================
   MEDICINAL PLANTS EXPLORER
   COMPLETE JAVASCRIPT
========================================= */


/* =========================================
   1. SETTINGS
========================================= */

const $ = id => document.getElementById(id);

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
scientific:"Ocimum tenuiflorum",
aliases:["holy basil"],
emoji:"🌿",
overview:"Tulsi, also known as Holy Basil, is an aromatic herb widely grown in India.",
characteristics:"It has green or purple leaves, a pleasant aroma and small flowers arranged on spikes.",
origin:"Indian subcontinent",
uses:"Traditionally used in herbal preparations and commonly grown in home gardens.",
facts:"Tulsi is often called the Queen of Herbs."
},

{
name:"Neem",
scientific:"Azadirachta indica",
aliases:[],
emoji:"🌳",
overview:"Neem is a well-known evergreen tree found widely across India.",
characteristics:"It has a broad crown, compound leaves, small white flowers and olive-like fruits.",
origin:"Indian subcontinent",
uses:"Traditionally used in personal-care products, gardening and agricultural preparations.",
facts:"Neem is sometimes called the Village Pharmacy."
},

{
name:"Aloe Vera",
scientific:"Aloe barbadensis miller",
aliases:["aloe"],
emoji:"🪴",
overview:"Aloe Vera is a succulent plant known for the clear gel found inside its thick leaves.",
characteristics:"It has fleshy, pointed leaves arranged in a rosette.",
origin:"Arabian Peninsula",
uses:"Its gel is commonly used in cosmetic and personal-care products.",
facts:"Aloe Vera stores water in its thick leaves."
},

{
name:"Mint",
scientific:"Mentha",
aliases:["pudina"],
emoji:"🌱",
overview:"Mint is an aromatic herb widely used in cooking, beverages and traditional herbal preparations.",
characteristics:"It has green, fragrant leaves and square stems.",
origin:"Europe and Asia",
uses:"Commonly used as a culinary herb and in refreshing drinks.",
facts:"Mint belongs to the Lamiaceae family."
},

{
name:"Turmeric",
scientific:"Curcuma longa",
aliases:["haldi"],
emoji:"🟠",
overview:"Turmeric is a tropical plant whose underground rhizome is widely used as a spice.",
characteristics:"It has broad green leaves and underground orange-yellow rhizomes.",
origin:"Indian subcontinent and Southeast Asia",
uses:"Used in cooking, traditional preparations and natural colouring.",
facts:"Its yellow colour comes mainly from curcuminoids."
},

{
name:"Garlic",
scientific:"Allium sativum",
aliases:["lahsun"],
emoji:"🧄",
overview:"Garlic is a bulb-producing plant widely used around the world as a food ingredient.",
characteristics:"It has narrow leaves and an underground bulb made up of several cloves.",
origin:"Central Asia",
uses:"Commonly used as a spice and flavouring ingredient.",
facts:"Garlic belongs to the same plant family as onions."
},

{
name:"Curry Leaf",
scientific:"Murraya koenigii",
aliases:["curry leaves","kadi patta"],
emoji:"🍃",
overview:"Curry Leaf is a small tropical tree whose aromatic leaves are widely used in Indian cooking.",
characteristics:"It has compound leaves made up of several small leaflets.",
origin:"Indian subcontinent",
uses:"Its leaves are commonly used for seasoning dishes.",
facts:"Curry leaves release their aroma when added to hot oil."
},

{
name:"Rosemary",
scientific:"Salvia rosmarinus",
aliases:[],
emoji:"🌿",
overview:"Rosemary is an aromatic evergreen herb commonly used in cooking and gardening.",
characteristics:"It has narrow, needle-like leaves and small flowers.",
origin:"Mediterranean region",
uses:"Used as a culinary herb and in fragrances.",
facts:"Rosemary can grow as a small woody shrub."
},

{
name:"Lavender",
scientific:"Lavandula",
aliases:[],
emoji:"💜",
overview:"Lavender is an aromatic flowering plant known for its purple flowers.",
characteristics:"It has narrow grey-green leaves and clusters of purple flowers.",
origin:"Mediterranean region",
uses:"Commonly used in perfumes, fragrances and soaps.",
facts:"Lavender attracts bees and butterflies."
},

{
name:"Chamomile",
scientific:"Matricaria chamomilla",
aliases:[],
emoji:"🌼",
overview:"Chamomile is a flowering herb known for its small daisy-like flowers.",
characteristics:"It has delicate leaves, white petals and a yellow central flower head.",
origin:"Europe and Western Asia",
uses:"Traditionally used in herbal infusions and aromatic products.",
facts:"Chamomile flowers look similar to small daisies."
},

{
name:"Amla",
scientific:"Phyllanthus emblica",
aliases:["indian gooseberry"],
emoji:"🟢",
overview:"Amla is a tree that produces greenish-yellow fruits with a sour taste.",
characteristics:"It has small leaves and round greenish fruits.",
origin:"Indian subcontinent",
uses:"The fruit is widely used in food products, pickles and traditional preparations.",
facts:"Amla fruit is naturally rich in vitamin C."
},

{
name:"Brahmi",
scientific:"Bacopa monnieri",
aliases:["water hyssop"],
emoji:"🌱",
overview:"Brahmi is a small creeping herb that commonly grows in wet environments.",
characteristics:"It has small fleshy leaves and delicate flowers.",
origin:"Indian subcontinent and other tropical regions",
uses:"Traditionally included in herbal preparations.",
facts:"Brahmi can grow near ponds."
},

{
name:"Moringa",
scientific:"Moringa oleifera",
aliases:["drumstick tree","sahjan"],
emoji:"🌳",
overview:"Moringa is a fast-growing tree known for its nutritious leaves and long seed pods.",
characteristics:"It has compound leaves, white flowers and long narrow pods.",
origin:"Indian subcontinent",
uses:"Its leaves and pods are commonly used as food.",
facts:"Moringa is sometimes called the Drumstick Tree."
},

{
name:"Lemongrass",
scientific:"Cymbopogon citratus",
aliases:["lemon grass"],
emoji:"🌾",
overview:"Lemongrass is a tropical grass known for its fresh lemon-like fragrance.",
characteristics:"It grows in dense clumps with long narrow leaves.",
origin:"South and Southeast Asia",
uses:"Commonly used in herbal teas, cooking and fragrances.",
facts:"Its leaves release a lemon-like scent."
},

{
name:"Eucalyptus",
scientific:"Eucalyptus globulus",
aliases:["nilgiri"],
emoji:"🌳",
overview:"Eucalyptus is a group of trees known for their aromatic leaves and tall growth.",
characteristics:"Many species have long leaves and a characteristic fragrance.",
origin:"Australia",
uses:"Its wood is used in several industries and its aromatic oil in commercial products.",
facts:"Many eucalyptus species are fast-growing evergreen trees."
},

{
name:"Cinnamon",
scientific:"Cinnamomum verum",
aliases:["dalchini"],
emoji:"🟤",
overview:"Cinnamon is a spice obtained from the inner bark of certain trees.",
characteristics:"It is an evergreen tree with aromatic leaves and bark.",
origin:"Sri Lanka and South Asia",
uses:"Widely used as a spice in food, desserts and beverages.",
facts:"Cinnamon sticks are made from dried inner bark."
},

{
name:"Clove",
scientific:"Syzygium aromaticum",
aliases:["laung"],
emoji:"🌸",
overview:"Clove is an aromatic spice obtained from the dried flower buds of a tropical tree.",
characteristics:"It has glossy leaves and small flower buds.",
origin:"Maluku Islands, Indonesia",
uses:"Used in cooking, fragrances and products containing clove oil.",
facts:"Cloves are actually dried flower buds."
},

{
name:"Hibiscus",
scientific:"Hibiscus rosa-sinensis",
aliases:["china rose","gudhal"],
emoji:"🌺",
overview:"Hibiscus is a flowering shrub widely grown in tropical gardens.",
characteristics:"It has broad green leaves and large colourful flowers.",
origin:"Tropical Asia",
uses:"Its flowers are used for decoration and in some personal-care preparations.",
facts:"Hibiscus flowers attract butterflies."
},

{
name:"Gotu Kola",
scientific:"Centella asiatica",
aliases:["mandukaparni"],
emoji:"🍀",
overview:"Gotu Kola is a small creeping herb commonly found in moist environments.",
characteristics:"It has rounded fan-shaped leaves and small flowers.",
origin:"Asia",
uses:"Traditionally included in herbal preparations.",
facts:"Gotu Kola spreads through creeping stems."
},

{
name:"Ginger",
scientific:"Zingiber officinale",
aliases:["adrak"],
emoji:"🫚",
overview:"Ginger is an aromatic plant whose underground rhizome is widely used as a spice.",
characteristics:"It has narrow leaves and a branching underground rhizome.",
origin:"Southeast Asia",
uses:"Commonly used in cooking and traditional herbal preparations.",
facts:"The part commonly used is the underground rhizome."
},

{
name:"Licorice",
scientific:"Glycyrrhiza glabra",
aliases:["mulethi"],
emoji:"🌱",
overview:"Licorice is a plant whose roots have a long history of use in traditional preparations.",
characteristics:"It is a perennial herb with compound leaves and small flowers.",
origin:"Europe and Asia",
uses:"Its roots are used in flavouring and traditional preparations.",
facts:"Licorice root contains a sweet compound called glycyrrhizin."
},

{
name:"Fennel",
scientific:"Foeniculum vulgare",
aliases:["saunf"],
emoji:"🌾",
overview:"Fennel is an aromatic plant commonly grown for its seeds and leaves.",
characteristics:"It has feathery leaves and yellow flowers.",
origin:"Mediterranean region",
uses:"Its seeds are commonly used as a culinary spice.",
facts:"Fennel belongs to the carrot family."
},

{
name:"Pomegranate",
scientific:"Punica granatum",
aliases:["anar"],
emoji:"🍎",
overview:"Pomegranate is a fruit-bearing shrub or small tree.",
characteristics:"It has glossy leaves, colourful flowers and round fruits containing many seeds.",
origin:"Iran and surrounding regions",
uses:"Its fruits are widely eaten fresh and used in food products.",
facts:"The edible seeds are surrounded by juicy red pulp."
}

];


/* =========================================
   3. NORMALIZE SEARCH TEXT
========================================= */

function normalizeText(text) {

    return String(text || "")
        .toLowerCase()
        .replace(/[_-]/g, " ")
        .replace(/[^\w\s]/g, "")
        .replace(/\s+/g, " ")
        .trim();

}


/* =========================================
   4. FIND PLANT
========================================= */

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
   5. LIGHT AND DARK MODE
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
   6. PLANT OF THE DAY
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
   7. DISPLAY PLANT INFORMATION
========================================= */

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

        if ($("voiceStatus")) {
            $("voiceStatus").textContent =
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

    utterance.onstart = () => {

        if ($("voiceStatus")) {
            $("voiceStatus").textContent =
                "🔊 Reading information...";
        }

    };

    utterance.onend = () => {

        if ($("voiceStatus")) {
            $("voiceStatus").textContent =
                "Narration completed.";
        }

    };

    speechSynthesis.speak(utterance);

}

$("speakInformation")?.addEventListener(
    "click",
    speakPlantInformation
);

$("pauseVoice")?.addEventListener("click", () => {

    if ("speechSynthesis" in window) {
        speechSynthesis.pause();
    }

});

$("resumeVoice")?.addEventListener("click", () => {

    if ("speechSynthesis" in window) {
        speechSynthesis.resume();
    }

});

$("stopVoice")?.addEventListener("click", () => {

    if ("speechSynthesis" in window) {
        speechSynthesis.cancel();
    }

    if ($("voiceStatus")) {
        $("voiceStatus").textContent =
            "Narration stopped.";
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
   10. TEACHABLE MACHINE MODEL
========================================= */

async function loadModel() {

    if ($("categoryStatus")) {
        $("categoryStatus").textContent =
            "Loading AI model...";
    }

    try {

        model = await tmImage.load(
            MODEL_URL + "model.json",
            MODEL_URL + "metadata.json"
        );

        if ($("categoryStatus")) {
            $("categoryStatus").textContent =
                "✅ AI model ready. Upload a plant image.";
        }

    } catch (error) {

        console.error("Model loading error:", error);

        if ($("categoryStatus")) {
            $("categoryStatus").textContent =
                "Unable to load AI model. Check your internet connection.";
        }

    }

}

loadModel();


/* =========================================
   11. IMAGE UPLOAD
========================================= */

$("file")?.addEventListener("change", event => {

    const file = event.target.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {

        $("categoryStatus").textContent =
            "Please select an image.";

        return;

    }

    const reader = new FileReader();

    reader.onload = event => {

        currentImage = new Image();

        currentImage.onload = () => {

            $("preview").src = event.target.result;

            $("previewBox").classList.remove("hidden");

            $("classify").disabled = false;

            $("categoryStatus").textContent =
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

    $("classify").disabled = true;

    $("predictions").innerHTML = "";

    $("categoryStatus").textContent =
        "Upload another plant image.";

});


/* =========================================
   13. AI CLASSIFICATION
========================================= */

async function classifyPlant() {

    if (!model) {

        $("categoryStatus").textContent =
            "Please wait. AI model is loading.";

        return;

    }

    if (!currentImage) {

        $("categoryStatus").textContent =
            "Please upload or capture an image.";

        return;

    }

    const button = $("classify");

    button.disabled = true;
    button.textContent = "Identifying...";

    $("categoryStatus").textContent =
        "🔍 Analysing image...";

    $("predictions").innerHTML = "";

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

            $("categoryStatus").textContent =
                "⚠️ Not confident enough. Try another clear image.";

            return;

        }

        const plant = findPlant(best.className);

        if (!plant) {

            $("categoryStatus").textContent =
                "AI identified " + best.className +
                ", but information is unavailable.";

            return;

        }

        $("categoryStatus").textContent =
            `✅ Identified: ${plant.name} (${confidence.toFixed(1)}%)`;

        displayPlant(plant);

    } catch (error) {

        console.error(error);

        $("categoryStatus").textContent =
            "Identification failed. Please try again.";

    } finally {

        button.disabled = false;
        button.textContent = "🔍 Identify Plant";

    }

}

$("classify")?.addEventListener(
    "click",
    classifyPlant
);


/* =========================================
   14. PREDICTION RESULTS
========================================= */

function displayPredictions(results) {

    const predictions = $("predictions");

    predictions.innerHTML =
        "<h3>AI Prediction Results</h3>";

    results.slice(0, 5).forEach(result => {

        const percentage =
            (result.probability * 100).toFixed(1);

        const row =
            document.createElement("div");

        row.className = "prediction-item";

        const heading =
            document.createElement("div");

        heading.className = "prediction-heading";

        const name =
            document.createElement("span");

        name.textContent = result.className;

        const percent =
            document.createElement("strong");

        percent.textContent = percentage + "%";

        heading.appendChild(name);
        heading.appendChild(percent);

        const track =
            document.createElement("div");

        track.className = "prediction-track";

        const fill =
            document.createElement("div");

        fill.className = "prediction-fill";
        fill.style.width = percentage + "%";

        track.appendChild(fill);

        row.appendChild(heading);
        row.appendChild(track);

        predictions.appendChild(row);

    });

}


/* =========================================
   15. CAMERA
========================================= */

async function openCamera() {

    if (!navigator.mediaDevices?.getUserMedia) {

        $("categoryStatus").textContent =
            "Camera is unavailable. Open the website using HTTPS.";

        return;

    }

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

        $("categoryStatus").textContent =
            "Camera started. Capture a plant photo.";

    } catch (error) {

        console.error(error);

        $("categoryStatus").textContent =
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

        $("categoryStatus").textContent =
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

        $("classify").disabled = false;

        $("categoryStatus").textContent =
            "Photo captured. Click Identify Plant.";

        closeCamera();

    };

    currentImage.src = imageData;

}

$("startCamera")?.addEventListener(
    "click",
    openCamera
);

$("stopCamera")?.addEventListener(
    "click",
    closeCamera
);

$("capturePhoto")?.addEventListener(
    "click",
    takePhoto
);


/* =========================================
   16. BUILT-IN HEALTH DATABASE
   40 COMMON HEALTH TOPICS
========================================= */

const HEALTH_DATABASE = {

    "Common Cold": {
        keywords: ["cold", "common cold", "running nose", "runny nose"],
        plants: ["Tulsi", "Mint", "Ginger"]
    },

    "Cough": {
        keywords: ["cough", "dry cough", "wet cough"],
        plants: ["Tulsi", "Ginger", "Licorice"]
    },

    "Sore Throat": {
        keywords: ["sore throat", "throat pain", "throat irritation"],
        plants: ["Tulsi", "Ginger", "Licorice"]
    },

    "Indigestion": {
        keywords: ["indigestion", "dyspepsia", "poor digestion"],
        plants: ["Mint", "Ginger", "Fennel"]
    },

    "Bloating": {
        keywords: ["bloating", "gas", "stomach gas"],
        plants: ["Fennel", "Mint", "Ginger"]
    },

    "Nausea": {
        keywords: ["nausea", "feeling sick", "queasiness"],
        plants: ["Ginger", "Mint"]
    },

    "Constipation": {
        keywords: ["constipation", "hard stool"],
        plants: ["Fennel"]
    },

    "Diarrhoea": {
        keywords: ["diarrhoea", "diarrhea", "loose motion"],
        plants: ["Pomegranate", "Ginger"]
    },

    "Acidity": {
        keywords: ["acidity", "heartburn", "acid reflux"],
        plants: ["Ginger", "Chamomile"]
    },

    "Mouth Odour": {
        keywords: ["mouth odour", "bad breath", "halitosis"],
        plants: ["Mint", "Clove"]
    },

    "Toothache": {
        keywords: ["toothache", "tooth pain", "dental pain"],
        plants: ["Clove"]
    },

    "Skin Irritation": {
        keywords: ["skin irritation", "itching", "itchy skin"],
        plants: ["Aloe Vera", "Neem"]
    },

    "Dry Skin": {
        keywords: ["dry skin", "skin dryness"],
        plants: ["Aloe Vera"]
    },

    "Minor Skin Burns": {
        keywords: ["minor burns", "small burns", "sunburn"],
        plants: ["Aloe Vera"]
    },

    "Dandruff": {
        keywords: ["dandruff", "scalp flakes"],
        plants: ["Neem", "Aloe Vera"]
    },

    "Hair Care": {
        keywords: ["hair care", "hair health"],
        plants: ["Amla", "Hibiscus", "Aloe Vera"]
    },

    "Stress": {
        keywords: ["stress", "mental stress"],
        plants: ["Chamomile", "Lavender"]
    },

    "Sleep Difficulties": {
        keywords: ["sleep difficulties", "poor sleep", "insomnia"],
        plants: ["Chamomile", "Lavender"]
    },

    "Headache": {
        keywords: ["headache", "head pain"],
        plants: ["Mint", "Lavender"]
    },

    "Menstrual Discomfort": {
        keywords: ["menstrual discomfort", "period pain", "menstrual cramps"],
        plants: ["Ginger", "Chamomile"]
    },

    "Joint Discomfort": {
        keywords: ["joint discomfort", "joint pain"],
        plants: ["Turmeric", "Ginger"]
    },

    "Muscle Soreness": {
        keywords: ["muscle soreness", "muscle pain"],
        plants: ["Turmeric", "Ginger"]
    },

    "Inflammation Research": {
        keywords: ["inflammation", "inflammatory"],
        plants: ["Turmeric", "Ginger"]
    },

    "Oral Hygiene": {
        keywords: ["oral hygiene", "mouth hygiene", "gum health"],
        plants: ["Neem", "Clove"]
    },

    "Blood Sugar Research": {
        keywords: ["blood sugar", "diabetes", "high glucose"],
        plants: ["Cinnamon", "Turmeric"]
    },

    "Heart Health Research": {
        keywords: ["heart health", "cardiovascular health"],
        plants: ["Garlic", "Turmeric"]
    },

    "Liver Health Research": {
        keywords: ["liver health", "liver"],
        plants: ["Turmeric", "Amla"]
    },

    "Immune System Research": {
        keywords: ["immunity", "immune system", "immune health"],
        plants: ["Amla", "Tulsi", "Turmeric"]
    },

    "Eye Health": {
        keywords: ["eye health", "eyesight"],
        plants: ["Amla"]
    },

    "Respiratory Health": {
        keywords: ["respiratory health", "breathing health"],
        plants: ["Tulsi", "Ginger"]
    },

    "Seasonal Allergies": {
        keywords: ["seasonal allergies", "hay fever", "allergic rhinitis"],
        plants: ["Ginger", "Turmeric"]
    },

    "Sun Exposure Irritation": {
        keywords: ["sun exposure", "sun irritation"],
        plants: ["Aloe Vera"]
    },

    "Foot Odour": {
        keywords: ["foot odour", "smelly feet"],
        plants: ["Neem"]
    },

    "Minor Insect Bites": {
        keywords: ["insect bites", "mosquito bites", "bug bites"],
        plants: ["Aloe Vera"]
    },

    "Nutritional Support": {
        keywords: ["nutrition", "nutritional support"],
        plants: ["Moringa", "Amla"]
    },

    "Low Dietary Vitamin C": {
        keywords: ["vitamin c", "vitamin c deficiency"],
        plants: ["Amla"]
    },

    "Antioxidant Research": {
        keywords: ["antioxidants", "oxidative stress"],
        plants: ["Turmeric", "Amla", "Clove"]
    },

    "General Relaxation": {
        keywords: ["relaxation", "calming", "calm"],
        plants: ["Lavender", "Chamomile"]
    },

    "Digestive Comfort": {
        keywords: ["digestive comfort", "stomach discomfort"],
        plants: ["Mint", "Fennel", "Ginger"]
    },

    "Cold Weather Discomfort": {
        keywords: ["cold weather discomfort", "winter discomfort"],
        plants: ["Ginger", "Tulsi"]
    }

};


/* =========================================
   17. HEALTH DATABASE SEARCH
========================================= */

const diseaseInput = $("diseaseInput");
const diseaseResults = $("diseaseResults");
const searchDiseaseButton = $("searchDisease");
const diseaseSuggestions = $("diseaseSuggestions");


function getMatchingCondition(query) {

    const search = normalizeText(query);

    if (!search) return [];

    return Object.entries(HEALTH_DATABASE).filter(
        ([condition, data]) => {

            const allNames = [
                condition,
                ...data.keywords
            ];

            return allNames.some(name => {

                const normalized = normalizeText(name);

                return normalized === search ||
                    normalized.includes(search) ||
                    search.includes(normalized);

            });

        }
    );

}


/* =========================================
   18. SEARCH SUGGESTIONS
========================================= */

function showDiseaseSuggestions() {

    if (!diseaseInput || !diseaseSuggestions) return;

    const query = normalizeText(diseaseInput.value);

    diseaseSuggestions.innerHTML = "";

    if (!query) return;

    const matches = getMatchingCondition(query);

    matches.slice(0, 6).forEach(([condition]) => {

        const button = document.createElement("button");

        button.type = "button";
        button.className = "disease-suggestion";
        button.textContent = condition;

        button.addEventListener("click", () => {

            diseaseInput.value = condition;

            diseaseSuggestions.innerHTML = "";

            searchHealthCondition();

        });

        diseaseSuggestions.appendChild(button);

    });

}


/* =========================================
   19. INLINE PLANT INFORMATION
   Displays details inside the health result
========================================= */

function renderInlinePlantInformation(plant, container) {

    container.innerHTML = "";

    const details = document.createElement("div");
    details.className = "inline-plant-details";

    const sections = [
        ["🌿 Overview", plant.overview],
        ["🔍 Characteristics", plant.characteristics],
        ["🌍 Origin", plant.origin],
        ["🌱 Traditional Uses", plant.uses],
        ["💡 Interesting Facts", plant.facts]
    ];

    sections.forEach(([heading, description]) => {

        const item = document.createElement("div");
        item.className = "info-item";

        const title = document.createElement("h3");
        title.textContent = heading;

        const paragraph = document.createElement("p");
        paragraph.textContent = description;

        item.appendChild(title);
        item.appendChild(paragraph);

        details.appendChild(item);

    });

    const disclaimer = document.createElement("p");
    disclaimer.className = "plant-disclaimer";
    disclaimer.textContent =
        "Educational information only. Traditional uses do not establish that a plant can treat or cure a health condition.";

    details.appendChild(disclaimer);

    container.appendChild(details);

}


/* =========================================
   20. SHOW HEALTH RESULTS
========================================= */

function searchHealthCondition() {

    if (!diseaseInput || !diseaseResults) return;

    const query = diseaseInput.value.trim();

    diseaseResults.innerHTML = "";

    diseaseSuggestions.innerHTML = "";

    if (!query) {

        diseaseResults.innerHTML = `
            <div class="disease-result-card">
                <h3>Enter a health condition</h3>
                <p>Type a condition to search our database.</p>
            </div>
        `;

        return;

    }

    const matches = getMatchingCondition(query);

    if (matches.length === 0) {

        diseaseResults.innerHTML = `
            <div class="disease-result-card">
                <h3>❌ No matching condition found</h3>

                <p>
                    Try another spelling or search for:
                    Cold, Cough, Acidity, Skin Irritation,
                    Diabetes, Stress, Hair Care or Toothache.
                </p>
            </div>
        `;

        return;

    }

    matches.forEach(([condition, data]) => {

        const resultCard =
            document.createElement("div");

        resultCard.className = "disease-result-card";

        const heading =
            document.createElement("h3");

        heading.textContent =
            "🌿 " + condition;

        resultCard.appendChild(heading);

        const subtitle =
            document.createElement("p");

        subtitle.textContent =
            "Plants traditionally associated with this topic or studied in related research:";

        resultCard.appendChild(subtitle);

        data.plants.forEach(plantName => {

            const plant =
                PLANTS.find(item =>
                    normalizeText(item.name) ===
                    normalizeText(plantName)
                );

            if (!plant) return;

            const plantCard =
                document.createElement("div");

            plantCard.className = "disease-plant-card";

            const title =
                document.createElement("h4");

            title.textContent =
                plant.emoji + " " + plant.name;

            const scientific =
                document.createElement("p");

            scientific.textContent =
                plant.scientific;

            const description =
                document.createElement("p");

            description.textContent =
                plant.overview;

            const uses =
                document.createElement("p");

            uses.textContent =
                "Traditional uses: " + plant.uses;

            const detailsButton =
                document.createElement("button");

            detailsButton.type = "button";

            detailsButton.textContent =
                "View Plant Information";

            const detailsContainer =
                document.createElement("div");

            detailsButton.addEventListener("click", () => {

                const alreadyOpen =
                    !detailsContainer.classList.contains("hidden");

                if (alreadyOpen) {

                    detailsContainer.classList.add("hidden");

                    detailsButton.textContent =
                        "View Plant Information";

                } else {

                    renderInlinePlantInformation(
                        plant,
                        detailsContainer
                    );

                    detailsContainer.classList.remove("hidden");

                    detailsButton.textContent =
                        "Hide Plant Information";

                }

            });

            detailsContainer.className = "hidden";

            plantCard.appendChild(title);
            plantCard.appendChild(scientific);
            plantCard.appendChild(description);
            plantCard.appendChild(uses);
            plantCard.appendChild(detailsButton);
            plantCard.appendChild(detailsContainer);

            resultCard.appendChild(plantCard);

        });

        diseaseResults.appendChild(resultCard);

    });

}


/* =========================================
   21. CONNECT HEALTH SEARCH EVENTS
========================================= */

if (
    diseaseInput &&
    diseaseResults &&
    searchDiseaseButton &&
    diseaseSuggestions
) {

    diseaseInput.addEventListener(
        "input",
        showDiseaseSuggestions
    );

    searchDiseaseButton.addEventListener(
        "click",
        searchHealthCondition
    );

    diseaseInput.addEventListener(
        "keydown",
        event => {

            if (event.key === "Enter") {

                event.preventDefault();

                searchHealthCondition();

            }

        }
    );

    console.log(
        "Health database loaded:",
        Object.keys(HEALTH_DATABASE).length,
        "topics"
    );

} else {

    console.error(
        "Health Explorer HTML elements are missing."
    );

}


/* =========================================
   22. NURSERY DIRECTORY
========================================= */

const FIXED_ORIGIN =
"BR DAV Public School, Barauni Refinery Township, Begusarai, Bihar 851117";


const NURSERIES = [

{
name:"Hari Om Nursery – Ship Gate",
address:"Ship Gate, Township, NH-31",
mapSearch:"Hari Om Nursery Ship Gate Township NH 31 Begusarai Bihar"
},

{
name:"Hari Om Nursery – Makardahi",
address:"Refinery Township Road, near Makardahi",
mapSearch:"Hari Om Nursery Refinery Township Road Makardahi Begusarai Bihar"
},

{
name:"Sumitra Nursery – Head Branch",
address:"Mergang, near Barauni IOC Township",
mapSearch:"Sumitra Nursery Head Branch Mergang near Barauni IOC Township Begusarai Bihar"
},

{
name:"Sumitra Nursery – Singhaul Dih",
address:"Singhaul Dih",
mapSearch:"Sumitra Nursery Singhaul Dih Begusarai Bihar"
},

{
name:"Zen Garden",
address:"Kapasiya",
mapSearch:"Zen Garden Kapasiya Begusarai Bihar"
}

];


function displayNurseries() {

    const nurseryResults = $("nurseryResults");
    const nurseryStatus = $("nurseryStatus");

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
            "Showing all 5 nursery listings.";
    }

}

$("findNurseries")?.addEventListener(
    "click",
    displayNurseries
);


/* =========================================
   23. CLEANUP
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
   24. INITIAL SETTINGS
========================================= */

if ($("classify")) {
    $("classify").disabled = true;
}

console.log(
    "🌿 Medicinal Plants Explorer loaded successfully!"
);
