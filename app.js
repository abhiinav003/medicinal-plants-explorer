/* =========================================
   MEDICINAL PLANTS EXPLORER
   COMPLETE APP.JS
========================================= */


/* =========================================
   1. TEACHABLE MACHINE MODEL
========================================= */

const MODEL_URL =
    "https://teachablemachine.withgoogle.com/models/j0LiEqAHw/";


let model = null;
let currentPlant = null;
let currentImage = null;
let cameraStream = null;
let isSpeaking = false;


/* =========================================
   2. PLANT DATABASE
========================================= */

const PLANTS = [

    {
        name: "Tulsi",
        aliases: ["holy basil", "ocimum tenuiflorum"],
        scientific: "Ocimum tenuiflorum",
        emoji: "🌿",
        overview: "Tulsi, also known as Holy Basil, is an aromatic herb widely grown in India. It has an important place in traditional Indian culture and plant-based knowledge.",
        characteristics: "It has green or purple leaves, a pleasant aroma and small flowers arranged on spikes.",
        origin: "Indian subcontinent",
        uses: "Traditionally used in herbal preparations and commonly grown in home gardens. It is also studied for its natural plant compounds.",
        facts: "Tulsi is often called the Queen of Herbs and is considered a sacred plant in many Indian households."
    },

    {
        name: "Neem",
        aliases: ["azadirachta indica"],
        scientific: "Azadirachta indica",
        emoji: "🌳",
        overview: "Neem is a well-known evergreen tree found widely across India and other tropical regions.",
        characteristics: "It has a broad crown, compound leaves, small white flowers and olive-like fruits.",
        origin: "Indian subcontinent",
        uses: "Traditionally used in personal-care products, gardening and agricultural preparations. Neem compounds are also studied by researchers.",
        facts: "Neem is sometimes called the Village Pharmacy because of its many traditional uses."
    },

    {
        name: "Aloe Vera",
        aliases: ["aloe", "aloe barbadensis"],
        scientific: "Aloe barbadensis miller",
        emoji: "🪴",
        overview: "Aloe Vera is a succulent plant known for the clear gel found inside its thick leaves.",
        characteristics: "It has fleshy, pointed leaves arranged in a rosette and can produce yellow flowers.",
        origin: "Arabian Peninsula",
        uses: "Its gel is commonly used in cosmetic and personal-care products. It is also studied for its natural compounds.",
        facts: "Aloe Vera stores water in its thick leaves, helping it survive in dry conditions."
    },

    {
        name: "Mint",
        aliases: ["pudina", "mentha"],
        scientific: "Mentha",
        emoji: "🌱",
        overview: "Mint is an aromatic herb widely used in cooking, beverages and traditional herbal preparations.",
        characteristics: "It has green, fragrant leaves, square stems and a spreading growth habit.",
        origin: "Europe and Asia",
        uses: "Commonly used as a culinary herb, in refreshing drinks and in products containing mint oil.",
        facts: "Mint belongs to the Lamiaceae family, which also includes Tulsi and Rosemary."
    },

    {
        name: "Turmeric",
        aliases: ["haldi", "curcuma longa"],
        scientific: "Curcuma longa",
        emoji: "🟠",
        overview: "Turmeric is a tropical plant whose underground rhizome is widely used as a spice and colouring ingredient.",
        characteristics: "It has broad green leaves and underground orange-yellow rhizomes.",
        origin: "Indian subcontinent and Southeast Asia",
        uses: "Used in cooking, traditional preparations, cosmetics and natural colouring. Curcumin, a compound in turmeric, is widely studied.",
        facts: "The yellow colour of turmeric comes mainly from natural compounds called curcuminoids."
    },

    {
        name: "Garlic",
        aliases: ["allium sativum", "lahsun"],
        scientific: "Allium sativum",
        emoji: "🧄",
        overview: "Garlic is a bulb-producing plant widely used around the world as a food ingredient.",
        characteristics: "It has narrow leaves and an underground bulb made up of several cloves.",
        origin: "Central Asia",
        uses: "Commonly used as a spice and flavouring ingredient. Its natural sulphur compounds are also studied.",
        facts: "Garlic belongs to the same plant family as onions and leeks."
    },

    {
        name: "Curry Leaf",
        aliases: ["curry leaves", "murraya koenigii", "kadi patta"],
        scientific: "Murraya koenigii",
        emoji: "🍃",
        overview: "Curry Leaf is a small tropical tree whose aromatic leaves are widely used in Indian cooking.",
        characteristics: "It has compound leaves made up of several small, shiny leaflets.",
        origin: "Indian subcontinent",
        uses: "Its leaves are commonly used for seasoning dishes and are also included in traditional herbal preparations.",
        facts: "Curry leaves are often added to hot oil at the beginning of cooking to release their aroma."
    },

    {
        name: "Rosemary",
        aliases: ["salvia rosmarinus", "rosmarinus officinalis"],
        scientific: "Salvia rosmarinus",
        emoji: "🌿",
        overview: "Rosemary is an aromatic evergreen herb commonly used in cooking and gardening.",
        characteristics: "It has narrow, needle-like leaves and small blue, purple or white flowers.",
        origin: "Mediterranean region",
        uses: "Used as a culinary herb, in fragrances and in products containing aromatic plant oils.",
        facts: "Rosemary is an evergreen plant and can grow as a small woody shrub."
    },

    {
        name: "Lavender",
        aliases: ["lavandula"],
        scientific: "Lavandula",
        emoji: "💜",
        overview: "Lavender is an aromatic flowering plant known for its purple flower spikes and pleasant fragrance.",
        characteristics: "It has narrow grey-green leaves and clusters of purple or violet flowers.",
        origin: "Mediterranean region",
        uses: "Commonly used in perfumes, fragrances, soaps and aromatic products.",
        facts: "Lavender attracts pollinators such as bees and butterflies."
    },

    {
        name: "Chamomile",
        aliases: ["matricaria chamomilla", "chamomile flower"],
        scientific: "Matricaria chamomilla",
        emoji: "🌼",
        overview: "Chamomile is a flowering herb known for its small daisy-like flowers.",
        characteristics: "It has delicate leaves, white petals and a yellow central flower head.",
        origin: "Europe and Western Asia",
        uses: "Traditionally used in herbal infusions and aromatic products. Its plant compounds are also studied.",
        facts: "Chamomile flowers look similar to small daisies."
    },

    {
        name: "Amla",
        aliases: ["indian gooseberry", "phyllanthus emblica"],
        scientific: "Phyllanthus emblica",
        emoji: "🟢",
        overview: "Amla is a small to medium-sized tree that produces greenish-yellow fruits known for their sour and bitter taste.",
        characteristics: "It has small leaves arranged closely along its branches and round, greenish fruits.",
        origin: "Indian subcontinent",
        uses: "The fruit is widely used in food products, pickles and traditional preparations.",
        facts: "Amla fruit is naturally rich in vitamin C."
    },

    {
        name: "Brahmi",
        aliases: ["bacopa monnieri", "water hyssop"],
        scientific: "Bacopa monnieri",
        emoji: "🌱",
        overview: "Brahmi is a small creeping herb that commonly grows in wet and marshy environments.",
        characteristics: "It has small, fleshy leaves and delicate white or pale purple flowers.",
        origin: "Indian subcontinent and other tropical regions",
        uses: "Traditionally used in herbal preparations and studied for its natural plant compounds.",
        facts: "Brahmi can grow in waterlogged soil and near ponds."
    },

    {
        name: "Moringa",
        aliases: ["drumstick tree", "moringa oleifera", "sahjan"],
        scientific: "Moringa oleifera",
        emoji: "🌳",
        overview: "Moringa is a fast-growing tree known for its nutritious leaves and long seed pods.",
        characteristics: "It has small compound leaves, white flowers and long, narrow pods.",
        origin: "Indian subcontinent",
        uses: "Its leaves and pods are commonly used as food. Different parts of the plant are also studied for their natural compounds.",
        facts: "Moringa is sometimes called the Drumstick Tree because of the shape of its long pods."
    },

    {
        name: "Lemongrass",
        aliases: ["cymbopogon", "lemon grass"],
        scientific: "Cymbopogon citratus",
        emoji: "🌾",
        overview: "Lemongrass is a tropical grass known for its fresh lemon-like fragrance.",
        characteristics: "It grows in dense clumps with long, narrow leaves.",
        origin: "South and Southeast Asia",
        uses: "Commonly used in herbal teas, cooking, fragrances and aromatic oils.",
        facts: "The plant gets its name from the lemon-like scent released by its leaves."
    },

    {
        name: "Eucalyptus",
        aliases: ["nilgiri", "eucalyptus globulus"],
        scientific: "Eucalyptus globulus",
        emoji: "🌳",
        overview: "Eucalyptus is a group of trees known for their aromatic leaves and tall growth.",
        characteristics: "Many species have long leaves, smooth bark and a strong characteristic fragrance.",
        origin: "Australia",
        uses: "Eucalyptus wood is used in several industries, while its aromatic oil is used in commercial products.",
        facts: "Many eucalyptus species are fast-growing evergreen trees."
    },

    {
        name: "Cinnamon",
        aliases: ["dalchini", "cinnamomum verum"],
        scientific: "Cinnamomum verum",
        emoji: "🟤",
        overview: "Cinnamon is a spice obtained from the inner bark of certain trees.",
        characteristics: "It is an evergreen tree with aromatic leaves and bark that can be rolled into sticks.",
        origin: "Sri Lanka and South Asia",
        uses: "Widely used as a spice in food, desserts and beverages.",
        facts: "Cinnamon sticks are made from dried inner bark."
    },

    {
        name: "Clove",
        aliases: ["syzygium aromaticum", "laung"],
        scientific: "Syzygium aromaticum",
        emoji: "🌸",
        overview: "Clove is an aromatic spice obtained from the dried flower buds of a tropical evergreen tree.",
        characteristics: "The plant has glossy leaves and small flower buds that are harvested before opening.",
        origin: "Maluku Islands, Indonesia",
        uses: "Used in cooking, fragrances and products containing clove oil.",
        facts: "The cloves used in cooking are actually dried flower buds."
    },

    {
        name: "Hibiscus",
        aliases: ["china rose", "hibiscus rosa sinensis", "gudhal"],
        scientific: "Hibiscus rosa-sinensis",
        emoji: "🌺",
        overview: "Hibiscus is a flowering shrub widely grown in tropical gardens for its colourful flowers.",
        characteristics: "It has broad green leaves and large flowers that may be red, pink, yellow or other colours.",
        origin: "Tropical Asia",
        uses: "Its flowers are used for decoration and in some traditional hair-care and personal-care preparations.",
        facts: "Hibiscus flowers attract butterflies and other pollinators."
    },

    {
        name: "Gotu Kola",
        aliases: ["centella asiatica", "mandukaparni"],
        scientific: "Centella asiatica",
        emoji: "🍀",
        overview: "Gotu Kola is a small creeping herb commonly found in moist and tropical environments.",
        characteristics: "It has rounded, fan-shaped leaves and small flowers.",
        origin: "Asia",
        uses: "Traditionally included in herbal preparations and studied for its plant compounds.",
        facts: "Gotu Kola spreads along the ground through creeping stems."
    }

];


/* =========================================
   3. COMMON HTML ELEMENTS
========================================= */

const getElement = (id) => document.getElementById(id);

const themeToggle = getElement("themeToggle");

const dailyPlant = getElement("dailyPlant");

const fileInput = getElement("file");
const previewBox = getElement("previewBox");
const preview = getElement("preview");
const removeButton = getElement("remove");

const classifyButton = getElement("classify");

const categoryStatus = getElement("categoryStatus");
const predictions = getElement("predictions");

const informationSection = getElement("informationSection");
const information = getElement("information");

const speakInformation = getElement("speakInformation");
const pauseVoice = getElement("pauseVoice");
const resumeVoice = getElement("resumeVoice");
const stopVoice = getElement("stopVoice");
const voiceStatus = getElement("voiceStatus");

const copyButton = getElement("copy");
const copyStatus = getElement("copyStatus");


/* =========================================
   4. LIGHT AND DARK MODE
========================================= */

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


const savedTheme =
    localStorage.getItem("plantTheme") || "light";

applyTheme(savedTheme);


if (themeToggle) {

    themeToggle.addEventListener("click", () => {

        const newTheme =
            document.body.classList.contains("dark")
                ? "light"
                : "dark";

        applyTheme(newTheme);

    });

}


/* =========================================
   5. PLANT OF THE DAY
========================================= */

function showPlantOfTheDay() {

    if (!dailyPlant) return;

    const today = new Date();

    const startOfYear = new Date(
        today.getFullYear(),
        0,
        0
    );

    const dayNumber = Math.floor(
        (today - startOfYear) / 86400000
    );

    const plantIndex =
        dayNumber % PLANTS.length;

    const plant = PLANTS[plantIndex];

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
   6. FIND PLANT FROM AI LABEL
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

    const normalizedLabel =
        normalizeText(label);

    return PLANTS.find(plant => {

        const possibleNames = [
            plant.name,
            plant.scientific,
            ...plant.aliases
        ];

        return possibleNames.some(name => {

            const normalizedName =
                normalizeText(name);

            return (
                normalizedLabel === normalizedName ||
                normalizedLabel.includes(normalizedName) ||
                normalizedName.includes(normalizedLabel)
            );

        });

    });

}


/* =========================================
   7. DISPLAY PLANT INFORMATION
========================================= */

function displayPlant(plant) {

    if (!plant || !information) return;

    currentPlant = plant;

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

    if (voiceStatus) {
        voiceStatus.textContent =
            "Plant information loaded.";
    }

    speakPlantInformation();

    informationSection.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

}


/* =========================================
   8. VOICE NARRATION
========================================= */

function getPlantSpeechText(plant) {

    return `
        ${plant.name}.

        Scientific name: ${plant.scientific}.

        Overview.
        ${plant.overview}

        Characteristics.
        ${plant.characteristics}

        Origin.
        ${plant.origin}

        Traditional uses.
        ${plant.uses}

        Interesting facts.
        ${plant.facts}

        This information is for educational purposes only.
    `;

}


function speakPlantInformation() {

    if (!currentPlant) return;

    if (!("speechSynthesis" in window)) {

        if (voiceStatus) {
            voiceStatus.textContent =
                "Voice narration is not supported by this browser.";
        }

        return;

    }

    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(
        getPlantSpeechText(currentPlant)
    );

    utterance.lang = "en-IN";
    utterance.rate = 0.9;
    utterance.pitch = 1;

    const voices =
        window.speechSynthesis.getVoices();

    const preferredVoice = voices.find(voice =>
        voice.lang === "en-IN"
    );

    if (preferredVoice) {
        utterance.voice = preferredVoice;
    }

    utterance.onstart = () => {

        isSpeaking = true;

        if (voiceStatus) {
            voiceStatus.textContent =
                "🔊 Reading plant information...";
        }

    };

    utterance.onend = () => {

        isSpeaking = false;

        if (voiceStatus) {
            voiceStatus.textContent =
                "Narration completed.";
        }

    };

    utterance.onerror = () => {

        isSpeaking = false;

        if (voiceStatus) {
            voiceStatus.textContent =
                "Unable to play narration.";
        }

    };

    window.speechSynthesis.speak(utterance);

}


if (speakInformation) {

    speakInformation.addEventListener(
        "click",
        speakPlantInformation
    );

}


if (pauseVoice) {

    pauseVoice.addEventListener("click", () => {

        window.speechSynthesis.pause();

        if (voiceStatus) {
            voiceStatus.textContent =
                "Narration paused.";
        }

    });

}


if (resumeVoice) {

    resumeVoice.addEventListener("click", () => {

        window.speechSynthesis.resume();

        if (voiceStatus) {
            voiceStatus.textContent =
                "Narration resumed.";
        }

    });

}


if (stopVoice) {

    stopVoice.addEventListener("click", () => {

        window.speechSynthesis.cancel();

        isSpeaking = false;

        if (voiceStatus) {
            voiceStatus.textContent =
                "Narration stopped.";
        }

    });

}


/* =========================================
   9. COPY PLANT INFORMATION
========================================= */

if (copyButton) {

    copyButton.addEventListener("click", async () => {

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

Educational information only.

        `;

        try {

            await navigator.clipboard.writeText(text);

            if (copyStatus) {
                copyStatus.textContent =
                    "✅ Information copied successfully!";
            }

        } catch (error) {

            if (copyStatus) {
                copyStatus.textContent =
                    "Unable to copy. Please try again.";
            }

        }

    });

}


/* =========================================
   10. LOAD TEACHABLE MACHINE MODEL
========================================= */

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
                "✅ AI model loaded successfully. Upload a plant image.";
        }

    } catch (error) {

        console.error("Model loading error:", error);

        if (categoryStatus) {
            categoryStatus.textContent =
                "❌ Unable to load AI model. Check your internet connection.";
        }

    }

}

loadModel();


/* =========================================
   11. IMAGE UPLOAD AND PREVIEW
========================================= */

if (fileInput) {

    fileInput.addEventListener("change", event => {

        const file = event.target.files[0];

        if (!file) return;

        if (!file.type.startsWith("image/")) {

            if (categoryStatus) {
                categoryStatus.textContent =
                    "Please select a valid image.";
            }

            return;

        }

        const reader = new FileReader();

        reader.onload = e => {

            currentImage = new Image();

            currentImage.onload = () => {

                if (preview) {
                    preview.src = e.target.result;
                }

                previewBox?.classList.remove("hidden");

                if (classifyButton) {
                    classifyButton.disabled = false;
                }

                if (categoryStatus) {
                    categoryStatus.textContent =
                        "Image ready. Click Identify Plant.";
                }

            };

            currentImage.src = e.target.result;

        };

        reader.readAsDataURL(file);

    });

}


/* =========================================
   12. REMOVE UPLOADED IMAGE
========================================= */

function removeImage() {

    currentImage = null;

    if (fileInput) {
        fileInput.value = "";
    }

    if (preview) {
        preview.src = "";
    }

    previewBox?.classList.add("hidden");

    if (classifyButton) {
        classifyButton.disabled = true;
    }

    if (predictions) {
        predictions.innerHTML = "";
    }

    if (categoryStatus) {
        categoryStatus.textContent =
            "Upload another plant image.";
    }

}


if (removeButton) {

    removeButton.addEventListener(
        "click",
        removeImage
    );

}


/* =========================================
   13. AI PLANT CLASSIFICATION
========================================= */

async function classifyPlant() {

    if (!model) {

        if (categoryStatus) {
            categoryStatus.textContent =
                "AI model is still loading. Please wait.";
        }

        return;

    }

    if (!currentImage) {

        if (categoryStatus) {
            categoryStatus.textContent =
                "Please upload or capture an image first.";
        }

        return;

    }

    if (classifyButton) {
        classifyButton.disabled = true;
        classifyButton.textContent = "Identifying...";
    }

    if (categoryStatus) {
        categoryStatus.textContent =
            "🔍 Analysing your plant image...";
    }

    if (predictions) {
        predictions.innerHTML = "";
    }

    try {

        const results = await model.predict(currentImage);

        results.sort((a, b) =>
            b.probability - a.probability
        );

        displayPredictions(results);

        const bestResult = results[0];

        const confidence =
            bestResult.probability * 100;

        const matchedPlant =
            findPlant(bestResult.className);

        if (confidence < 50) {

            if (categoryStatus) {
                categoryStatus.textContent =
                    "⚠️ The AI is not confident enough. Try another clear plant image.";
            }

            return;

        }

        if (!matchedPlant) {

            if (categoryStatus) {
                categoryStatus.textContent =
                    `AI identified: ${bestResult.className}, but detailed information is not available in the plant database.`;
            }

            return;

        }

        if (categoryStatus) {

            categoryStatus.textContent =
                `✅ Identified: ${matchedPlant.name} (${confidence.toFixed(1)}% confidence)`;

        }

        displayPlant(matchedPlant);

    } catch (error) {

        console.error("Classification error:", error);

        if (categoryStatus) {
            categoryStatus.textContent =
                "Something went wrong during identification. Please try again.";
        }

    } finally {

        if (classifyButton) {
            classifyButton.disabled = false;
            classifyButton.textContent = "Identify Plant";
        }

    }

}


if (classifyButton) {

    classifyButton.addEventListener(
        "click",
        classifyPlant
    );

}


/* =========================================
   14. DISPLAY AI PREDICTIONS
========================================= */

function displayPredictions(results) {

    if (!predictions) return;

    predictions.innerHTML = `
        <h3>AI Prediction Results</h3>
    `;

    results.slice(0, 5).forEach(result => {

        const percentage =
            (result.probability * 100).toFixed(1);

        const row = document.createElement("div");

        row.className = "prediction-item";

        row.innerHTML = `

            <div class="prediction-heading">

                <span>${result.className}</span>

                <strong>${percentage}%</strong>

            </div>

            <div class="prediction-track">

                <div class="prediction-fill"
                     style="width: ${percentage}%">
                </div>

            </div>

        `;

        predictions.appendChild(row);

    });

}


/* =========================================
   15. WEBCAM
========================================= */

const startCamera = getElement("startCamera");
const cameraBox = getElement("cameraBox");
const cameraVideo = getElement("cameraVideo");
const capturePhoto = getElement("capturePhoto");
const stopCamera = getElement("stopCamera");
const cameraCanvas = getElement("cameraCanvas");


async function openCamera() {

    if (!navigator.mediaDevices ||
        !navigator.mediaDevices.getUserMedia) {

        if (categoryStatus) {
            categoryStatus.textContent =
                "Camera is not supported by this browser.";
        }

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

        if (cameraVideo) {
            cameraVideo.srcObject = cameraStream;
        }

        cameraBox?.classList.remove("hidden");

        if (categoryStatus) {
            categoryStatus.textContent =
                "Camera started. Capture a plant photo.";
        }

    } catch (error) {

        console.error("Camera error:", error);

        if (categoryStatus) {
            categoryStatus.textContent =
                "Unable to access camera. Please allow camera permission.";
        }

    }

}


function closeCamera() {

    if (cameraStream) {

        cameraStream.getTracks().forEach(track => {
            track.stop();
        });

        cameraStream = null;

    }

    if (cameraVideo) {
        cameraVideo.srcObject = null;
    }

    cameraBox?.classList.add("hidden");

}


function captureCameraPhoto() {

    if (!cameraVideo || !cameraCanvas) return;

    if (!cameraVideo.videoWidth) {

        if (categoryStatus) {
            categoryStatus.textContent =
                "Camera is not ready yet. Please wait.";
        }

        return;

    }

    cameraCanvas.width =
        cameraVideo.videoWidth;

    cameraCanvas.height =
        cameraVideo.videoHeight;

    const context =
        cameraCanvas.getContext("2d");

    context.drawImage(
        cameraVideo,
        0,
        0,
        cameraCanvas.width,
        cameraCanvas.height
    );

    const imageData =
        cameraCanvas.toDataURL("image/jpeg");

    currentImage = new Image();

    currentImage.onload = () => {

        if (preview) {
            preview.src = imageData;
        }

        previewBox?.classList.remove("hidden");

        if (classifyButton) {
            classifyButton.disabled = false;
        }

        if (categoryStatus) {
            categoryStatus.textContent =
                "Photo captured. Click Identify Plant.";
        }

        closeCamera();

    };

    currentImage.src = imageData;

}


if (startCamera) {
    startCamera.addEventListener("click", openCamera);
}

if (stopCamera) {
    stopCamera.addEventListener("click", closeCamera);
}

if (capturePhoto) {
    capturePhoto.addEventListener("click", captureCameraPhoto);
}


/* =========================================
   16. DISEASE & MEDICINAL PLANT EXPLORER
========================================= */

const diseaseInput = getElement("diseaseInput");
const searchDisease = getElement("searchDisease");
const diseaseResults = getElement("diseaseResults");


const DISEASE_PLANTS = [

    {
        keywords: [
            "cold",
            "common cold",
            "cough",
            "throat"
        ],
        topic: "Cold and Cough",
        plants: ["Tulsi", "Mint"]
    },

    {
        keywords: [
            "indigestion",
            "digestion",
            "digestive",
            "stomach discomfort"
        ],
        topic: "Digestive Health",
        plants: ["Mint", "Chamomile"]
    },

    {
        keywords: [
            "skin",
            "skin irritation",
            "skin care",
            "dry skin"
        ],
        topic: "Skin Care",
        plants: ["Aloe Vera", "Neem"]
    },

    {
        keywords: [
            "inflammation",
            "inflammatory"
        ],
        topic: "Inflammation Research",
        plants: ["Turmeric", "Clove"]
    },

    {
        keywords: [
            "oral hygiene",
            "mouth health",
            "dental",
            "teeth",
            "mouth"
        ],
        topic: "Oral Hygiene",
        plants: ["Neem", "Clove"]
    },

    {
        keywords: [
            "diabetes",
            "blood sugar",
            "blood glucose"
        ],
        topic: "Blood Sugar Research",
        plants: ["Cinnamon", "Turmeric"]
    },

    {
        keywords: [
            "stress",
            "relaxation",
            "sleep",
            "calm"
        ],
        topic: "Relaxation Research",
        plants: ["Chamomile", "Lavender"]
    }

];


function searchDiseasePlants() {

    if (!diseaseInput || !diseaseResults) return;

    const query =
        normalizeText(diseaseInput.value);

    if (!query) {

        diseaseResults.textContent =
            "Please enter a health condition or topic.";

        return;

    }

    const matchedTopics =
        DISEASE_PLANTS.filter(item => {

            return item.keywords.some(keyword => {

                const normalizedKeyword =
                    normalizeText(keyword);

                return (
                    query === normalizedKeyword ||
                    query.includes(normalizedKeyword) ||
                    normalizedKeyword.includes(query)
                );

            });

        });

    diseaseResults.innerHTML = "";

    if (matchedTopics.length === 0) {

        diseaseResults.innerHTML = `
            <div class="disease-result-card">

                <h3>🔍 No matching topic found</h3>

                <p>
                    No matching entry was found in our current
                    educational database. Try a different
                    health-related topic.
                </p>

            </div>
        `;

        return;

    }

    matchedTopics.forEach(topic => {

        const card =
            document.createElement("div");

        card.className = "disease-result-card";

        const heading =
            document.createElement("h3");

        heading.textContent =
            "🌿 " + topic.topic;

        card.appendChild(heading);

        topic.plants.forEach(plantName => {

            const plant =
                PLANTS.find(item =>
                    item.name === plantName
                );

            if (!plant) return;

            const plantCard =
                document.createElement("div");

            plantCard.className = "disease-plant";

            plantCard.innerHTML = `

                <h4>
                    ${plant.emoji}
                    ${plant.name}
                </h4>

                <p><i>${plant.scientific}</i></p>

                <p>${plant.overview}</p>

                <p>
                    <strong>Traditional uses and research:</strong>
                    ${plant.uses}
                </p>

            `;

            card.appendChild(plantCard);

        });

        diseaseResults.appendChild(card);

    });

}


if (searchDisease) {

    searchDisease.addEventListener(
        "click",
        searchDiseasePlants
    );

}


if (diseaseInput) {

    diseaseInput.addEventListener("keydown", event => {

        if (event.key === "Enter") {
            searchDiseasePlants();
        }

    });

}


/* =========================================
   17. NEARBY NURSERIES DIRECTORY
========================================= */

const findNurseries = getElement("findNurseries");
const nurseryStatus = getElement("nurseryStatus");
const nurseryResults = getElement("nurseryResults");


/*
   Fixed starting point for all directions.
   The visitor's current GPS location is not used.
*/

const FIXED_ORIGIN =
    "BRDAV Public School, Begusarai, Bihar";


const NURSERIES = [

    {
        name: "Hari Om Nursery – Ship Gate",
        address: "Ship Gate, Township, NH-31",
        mapSearch:
            "Hari Om Nursery Ship Gate Township NH 31 Begusarai Bihar 851117"
    },

    {
        name: "Hari Om Nursery – Makardahi",
        address: "Refinery Township Road, near Makardahi",
        mapSearch:
            "Hari Om Nursery Refinery Township Road Makardahi Begusarai Bihar 851134"
    },

    {
        name: "Sumitra Nursery – Head Branch",
        address: "Mergang, near Barauni IOC Township",
        mapSearch:
            "Sumitra Nursery Head Branch Mergang near Barauni IOC Township Begusarai Bihar"
    },

    {
        name: "Sumitra Nursery – Singhaul Dih",
        address: "Singhaul Dih",
        mapSearch:
            "Sumitra Nursery Singhaul Dih Begusarai Bihar 851134"
    },

    {
        name: "Zen Garden",
        address: "Kapasiya",
        mapSearch:
            "Zen Garden Kapasiya Begusarai Bihar"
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

        const mapButton =
            document.createElement("a");

        mapButton.className = "direction-button";

        mapButton.textContent =
            "📍 Get Directions";

        mapButton.href =
            "https://www.google.com/maps/dir/?api=1" +
            "&origin=" + encodeURIComponent(FIXED_ORIGIN) +
            "&destination=" + encodeURIComponent(nursery.mapSearch) +
            "&travelmode=driving";

        mapButton.target = "_blank";

        mapButton.rel = "noopener noreferrer";

        card.appendChild(title);
        card.appendChild(address);
        card.appendChild(mapButton);

        nurseryResults.appendChild(card);

    });

    if (nurseryStatus) {
        nurseryStatus.textContent =
            "Showing all 5 available nurseries.";
    }

}


if (findNurseries) {

    findNurseries.addEventListener(
        "click",
        displayNurseries
    );

}


/* =========================================
   18. PAGE CLEANUP
========================================= */

window.addEventListener("beforeunload", () => {

    if (cameraStream) {

        cameraStream.getTracks().forEach(track => {
            track.stop();
        });

    }

    if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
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
