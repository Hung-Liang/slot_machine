// Language translations
const translations = {
    en: {
        title: "Slot Machine",
        clickToStart: "Click button to start",
        randomPick: "Random Pick!",
        optionsManagement: "Options Management",
        enterOptionName: "Enter option name",
        add: "Add",
        clearAll: "Clear All",
        csvBatchImport: "CSV Batch Import",
        csvPlaceholder: "Enter comma-separated option names, e.g.: Option1,Option2,Option3,Option4",
        formatHelp: "Format: Separate option names with commas, line breaks allowed",
        importCsv: "Import CSV",
        currentOptionsList: "Current Options List",
        items: "items",
        delete: "Delete",
        enterOptionNameAlert: "Please enter an option name!",
        optionExistsAlert: "This option already exists!",
        deleteConfirm: "Are you sure you want to delete",
        clearAllConfirm: "Are you sure you want to clear all options?",
        enterCsvDataAlert: "Please enter CSV data!",
        noValidDataAlert: "No valid option data found!",
        replaceDataConfirm: "options. Replace existing data?\\n(Cancel to add to existing list)",
        importSuccessAlert: "Successfully imported",
        addOptionsFirstAlert: "Please add some options first!",
    },
    "zh-TW": {
        title: "拉霸機",
        clickToStart: "點擊按鈕開始",
        randomPick: "隨機選擇！",
        optionsManagement: "選項管理",
        enterOptionName: "請輸入選項名稱",
        add: "新增",
        clearAll: "清空全部",
        csvBatchImport: "CSV批量匯入",
        csvPlaceholder: "請輸入以逗號分隔的選項名稱，例如：選項1,選項2,選項3,選項4",
        formatHelp: "格式：用逗號分隔選項名稱，可以換行",
        importCsv: "匯入CSV",
        currentOptionsList: "目前選項列表",
        items: "個",
        delete: "刪除",
        enterOptionNameAlert: "請輸入選項名稱！",
        optionExistsAlert: "此選項已存在！",
        deleteConfirm: "確定要刪除",
        clearAllConfirm: "確定要清空所有選項嗎？",
        enterCsvDataAlert: "請輸入CSV資料！",
        noValidDataAlert: "未找到有效的選項資料！",
        replaceDataConfirm: "個選項，要替換現有資料嗎？\\n（取消則會新增到現有列表）",
        importSuccessAlert: "成功匯入",
        addOptionsFirstAlert: "請先新增一些選項！",
    },
    ja: {
        title: "スロットマシン",
        clickToStart: "ボタンをクリックして開始",
        randomPick: "ランダム選択！",
        optionsManagement: "オプション管理",
        enterOptionName: "オプション名を入力してください",
        add: "追加",
        clearAll: "全削除",
        csvBatchImport: "CSV一括インポート",
        csvPlaceholder:
            "カンマ区切りでオプション名を入力してください。例：オプション1,オプション2,オプション3,オプション4",
        formatHelp: "形式：オプション名をカンマで区切り、改行も可能",
        importCsv: "CSVインポート",
        currentOptionsList: "現在のオプションリスト",
        items: "個",
        delete: "削除",
        enterOptionNameAlert: "オプション名を入力してください！",
        optionExistsAlert: "このオプションは既に存在します！",
        deleteConfirm: "削除してもよろしいですか",
        clearAllConfirm: "すべてのオプションを削除してもよろしいですか？",
        enterCsvDataAlert: "CSVデータを入力してください！",
        noValidDataAlert: "有効なオプションデータが見つかりません！",
        replaceDataConfirm:
            "個のオプションが見つかりました。既存のデータを置き換えますか？\\n（キャンセルで既存リストに追加）",
        importSuccessAlert: "正常にインポートしました",
        addOptionsFirstAlert: "まずオプションを追加してください！",
    },
};

let currentLanguage = "en";

// Change language function
function changeLanguage() {
    const languageSelect = document.getElementById("languageSelect");
    currentLanguage = languageSelect.value;
    document.documentElement.lang = currentLanguage;
    updateUILanguage();
    localStorage.setItem("selectedLanguage", currentLanguage);
}

// Update UI language
function updateUILanguage() {
    const lang = translations[currentLanguage];

    // Update text content
    document.title = lang.title;
    document.querySelector("h1").textContent = lang.title;
    document.getElementById("result").textContent = lang.clickToStart;
    document.getElementById("randomBtn").textContent = lang.randomPick;
    document.querySelector(".management-section h2").textContent = lang.optionsManagement;
    document.getElementById("optionInput").placeholder = lang.enterOptionName;
    document.querySelector(".btn-add").textContent = lang.add;
    document.querySelector(".btn-clear").textContent = lang.clearAll;
    document.querySelector(".csv-section h3").textContent = lang.csvBatchImport;
    document.getElementById("csvInput").placeholder = lang.csvPlaceholder;
    document.querySelector(".help-text").textContent = lang.formatHelp;
    document.querySelector(".btn-import").textContent = lang.importCsv;
    document.querySelector(".options-list h3").childNodes[0].textContent =
        lang.currentOptionsList + " (";
    document.querySelector(".options-list h3").childNodes[2].textContent = " " + lang.items + ")";

    // Update options list
    updateOptionsList();
}

// Initialize language from localStorage
function initializeLanguage() {
    const savedLanguage = localStorage.getItem("selectedLanguage") || "en";
    currentLanguage = savedLanguage;
    document.getElementById("languageSelect").value = savedLanguage;
    updateUILanguage();
}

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
    const lang = translations[currentLanguage];
    optionsList.innerHTML = "";
    optionCount.textContent = data.length;

    data.forEach((option, index) => {
        const optionItem = document.createElement("div");
        optionItem.className = "option-item";
        optionItem.innerHTML = `
      <span class="option-name">${option}</span>
      <button class="btn-delete" onclick="deleteOption(${index})">${lang.delete}</button>
    `;
        optionsList.appendChild(optionItem);
    });
}

// Add new option
function addOption() {
    const lang = translations[currentLanguage];
    const optionName = optionInput.value.trim();
    if (optionName === "") {
        alert(lang.enterOptionNameAlert);
        return;
    }

    if (data.includes(optionName)) {
        alert(lang.optionExistsAlert);
        return;
    }

    data.push(optionName);
    optionInput.value = "";
    updateOptionsList();
}

// Delete option
function deleteOption(index) {
    const lang = translations[currentLanguage];
    if (confirm(`${lang.deleteConfirm} "${data[index]}"?`)) {
        data.splice(index, 1);
        updateOptionsList();
    }
}

// Clear all options
function clearAllOptions() {
    const lang = translations[currentLanguage];
    if (confirm(lang.clearAllConfirm)) {
        data = [];
        updateOptionsList();
    }
}

// CSV import
function importFromCSV() {
    const lang = translations[currentLanguage];
    const csvText = csvInput.value.trim();
    if (csvText === "") {
        alert(lang.enterCsvDataAlert);
        return;
    }

    // Parse CSV (supports line breaks and comma separation)
    const options = csvText
        .split(/[,\n]/)
        .map((option) => option.trim())
        .filter((option) => option !== "");

    if (options.length === 0) {
        alert(lang.noValidDataAlert);
        return;
    }

    // Ask whether to replace existing data
    const shouldReplace = confirm(
        currentLanguage === "zh-TW"
            ? `發現 ${options.length} ${lang.replaceDataConfirm}`
            : currentLanguage === "ja"
            ? `${options.length}${lang.replaceDataConfirm}`
            : `Found ${options.length} ${lang.replaceDataConfirm}`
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
        `${lang.importSuccessAlert} ${
            shouldReplace
                ? options.length
                : options.filter((option) => !data.includes(option)).length
        } ${lang.items}!`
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
        const lang = translations[currentLanguage];
        alert(lang.addOptionsFirstAlert);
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

// Initialize display and language
initializeLanguage();
updateOptionsList();
