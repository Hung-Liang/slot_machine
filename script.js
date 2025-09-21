let data = ["Option1", "Option2", "Option3"];

const resultElement = document.getElementById("result");
const randomBtn = document.getElementById("randomBtn");
const optionInput = document.getElementById("optionInput");
const csvInput = document.getElementById("csvInput");
const optionsList = document.getElementById("optionsList");
const optionCount = document.getElementById("optionCount");

let intervalId;
let isRolling = false;

// Initialize options list display
function updateOptionsList() {
    optionsList.innerHTML = "";
    optionCount.textContent = data.length;

    data.forEach((option, index) => {
        const optionItem = document.createElement("div");
        optionItem.className = "option-item";
        optionItem.innerHTML = `
      <span class="option-name">${option}</span>
      <button class="btn-delete" onclick="deleteOption(${index})">Delete</button>
    `;
        optionsList.appendChild(optionItem);
    });
}

// Add new option
function addOption() {
    const optionName = optionInput.value.trim();
    if (optionName === "") {
        alert("Please enter an option name!");
        return;
    }

    if (data.includes(optionName)) {
        alert("This option already exists!");
        return;
    }

    data.push(optionName);
    optionInput.value = "";
    updateOptionsList();
}

// Delete option
function deleteOption(index) {
    if (confirm(`Are you sure you want to delete "${data[index]}"?`)) {
        data.splice(index, 1);
        updateOptionsList();
    }
}

// Clear all options
function clearAllOptions() {
    if (confirm("Are you sure you want to clear all options?")) {
        data = [];
        updateOptionsList();
    }
}

// CSV import
function importFromCSV() {
    const csvText = csvInput.value.trim();
    if (csvText === "") {
        alert("Please enter CSV data!");
        return;
    }

    // Parse CSV (supports line breaks and comma separation)
    const options = csvText
        .split(/[,\n]/)
        .map((option) => option.trim())
        .filter((option) => option !== "");

    if (options.length === 0) {
        alert("No valid option data found!");
        return;
    }

    // Ask whether to replace existing data
    const shouldReplace = confirm(
        `Found ${options.length} options. Replace existing data?\n(Cancel to add to existing list)`
    );

    if (shouldReplace) {
        data = [...new Set(options)]; // Use Set to remove duplicates
    } else {
        // Add to existing data, avoid duplicates
        const newOptions = options.filter((option) => !data.includes(option));
        data.push(...newOptions);
    }

    csvInput.value = "";
    updateOptionsList();
    alert(
        `Successfully imported ${
            shouldReplace
                ? options.length
                : options.filter((option) => !data.includes(option)).length
        } options!`
    );
}

// Press Enter to add option
optionInput.addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
        addOption();
    }
});

function startRolling() {
    if (isRolling) return;

    if (data.length === 0) {
        alert("Please add some options first!");
        return;
    }

    isRolling = true;
    randomBtn.disabled = true;
    resultElement.classList.add("rolling");

    let currentInterval = 50;
    const finalResult = data[Math.floor(Math.random() * data.length)];

    intervalId = setInterval(() => {
        const randomIndex = Math.floor(Math.random() * data.length);
        resultElement.textContent = data[randomIndex];
    }, currentInterval);

    setTimeout(() => {
        clearInterval(intervalId);

        let decelerationInterval = 200;
        const decelerationCount = 10;
        let currentCount = 0;

        intervalId = setInterval(() => {
            currentCount++;
            const randomIndex = Math.floor(Math.random() * data.length);
            resultElement.textContent = data[randomIndex];

            if (currentCount >= decelerationCount - 2) {
                const finalIndex = data.indexOf(finalResult);
                const nextIndex =
                    (finalIndex - (decelerationCount - currentCount) + data.length) % data.length;
                resultElement.textContent = data[nextIndex];
            }

            if (currentCount >= decelerationCount) {
                clearInterval(intervalId);
                resultElement.textContent = finalResult;
                resultElement.classList.remove("rolling");
                randomBtn.disabled = false;
                isRolling = false;
            }
        }, decelerationInterval);
    }, 2000);
}

randomBtn.addEventListener("click", startRolling);

// Initialize display
updateOptionsList();
