let db = JSON.parse(localStorage.getItem('distinctive_db')) || [];

function toggleTheme() { document.body.classList.toggle('dark-mode'); }

function colorizeText() {
    const text = document.getElementById('inputText').value;
    const style = document.getElementById('coloringStyle').value;
    const charColor = document.getElementById('charColor').value;
    const mColor = document.getElementById('mad').value;
    const fSize = document.getElementById('fontSizeRange').value;
    const fFamily = document.getElementById('fontFamily').value;

    const colors = {
        '\u064E': document.getElementById('fatha').value,
        '\u064F': document.getElementById('damma').value,
        '\u0650': document.getElementById('kasra').value,
        '\u0652': document.getElementById('sukun').value,
        '\u064B': document.getElementById('tanwin').value,
        '\u064C': document.getElementById('tanwin').value,
        '\u064D': document.getElementById('tanwin').value,
        '\u0651': "#000000" // الشدة
    };

    let html = "";
    const chars = Array.from(text);

    for (let i = 0; i < chars.length; i++) {
        let char = chars[i];
        let next = chars[i+1];

        // التحقق إذا كان الحرف هو حركة (Tashkeel)
        if (colors[char]) continue; 

        // إذا كان الحرف متبوعاً بحركة
        if (next && colors[next]) {
            let vCol = colors[next];
            if (style === 'full') {
                html += `<span style="color:${vCol}">${char}${next}</span>`;
            } else {
                html += `<span style="color:${charColor}">${char}</span><span style="color:${vCol}">${next}</span>`;
            }
            i++; // تخطي الحركة في الدورة القادمة
        } else if (['ا','و','ي','ى'].includes(char)) {
            html += `<span style="color:${mColor}">${char}</span>`;
        } else {
            html += `<span style="color:${charColor}">${char}</span>`;
        }
    }

    const res = document.getElementById('result');
    res.innerHTML = html;
    res.style.fontSize = fSize + 'px';
    res.style.fontFamily = fFamily;
    document.getElementById('printArea').innerHTML = html;
}

function speakText() {
    const text = document.getElementById('inputText').value;
    if (!text) return;
    window.speechSynthesis.cancel();
    const ut = new SpeechSynthesisUtterance(text);
    ut.lang = 'ar-SA';
    ut.rate = 0.8;
    window.speechSynthesis.speak(ut);
}

function saveToApp() {
    const txt = document.getElementById('inputText').value;
    if(!txt) return;
    db.push({ text: txt, date: new Date().toLocaleString() });
    localStorage.setItem('distinctive_db', JSON.stringify(db));
    renderArchive();
}

function renderArchive() {
    const list = document.getElementById('archiveList');
    list.innerHTML = db.map((item, idx) => `
        <div class="archive-item">
            <span>${item.text.substring(0,30)}...</span>
            <div>
                <button onclick="loadText(${idx})">فتح</button>
                <button onclick="deleteItem(${idx})" style="color:red">حذف</button>
            </div>
        </div>
    `).reverse().join('');
}

function loadText(idx) {
    document.getElementById('inputText').value = db[idx].text;
    colorizeText();
}

function deleteItem(idx) {
    db.splice(idx, 1);
    localStorage.setItem('distinctive_db', JSON.stringify(db));
    renderArchive();
}

window.onload = renderArchive;