const regionData = {
    "mondstadt": { /* ... данные ... */ name: "Мондштадт", archon: "Барбатос (Анемо Архонт)", mainPlot: "...", keyThemes: ["Свобода", "Поэзия", "Вино", "Ветры"], },
    "liyue": { name: "Ли Юэ", archon: "Моракс (Гео Архонт)", mainPlot: "...", keyThemes: ["Контракты", "Торговля", "Традиции", "Бессмертие"], },
    "inazuma": { name: "Инадзума", archon: "Бэл Фал фон Локи Дайнселеф (Электро Архонт)", mainPlot: "...", keyThemes: ["Вечность", "Изоляция", "Потеря", "Электро"], },
    "sumeru": { name: "Сумеру", archon: "Руккхадэвадха (Дендро Архонт)", mainPlot: "...", keyThemes: ["Знание", "Сны", "Истина", "Дендро"], },
    "fontaine": { name: "Фонтейн", archon: "Фокалор (Гидро Архонт)", mainPlot: "...", keyThemes: ["Справедливость", "Суд", "Театр", "Вода"], },
    "natlan": { name: "Натлан (В разработке)", archon: "Мур-Мури (Пиро Архонт)", mainPlot: "На данный момент известно, что Натлан — это регион войны, где выживает сильнейший. Ожидается, что сюжет будет посвящен племенным конфликтам, силе огня и концепции 'войны ради чести'.", keyThemes: ["Война", "Наследие", "Сила", "Пиро"], }
};

const navContainer = document.getElementById('region-nav');
const contentDisplay = document.getElementById('region-content-display');

function generateContentHTML(regionId) {
    const data = regionData[regionId];
    
    return `
        <h2>Сюжет: ${data.name}</h2>
        <h3>Архонт и Стихия</h3>
        <p><strong>Архонт:</strong> ${data.archon}</p>
        <h3>Основной Сюжет (Кратко)</h3>
        <p>${data.mainPlot}</p>
        <h3>Ключевые Темы Региона</h3>
        <p>${data.keyThemes.join(' • ')}</p>
        <p style="margin-top: 30px; font-style: italic; color: #94a3b8;">*Это краткое изложение основной сюжетной линии региона.</p>
    `;
}

function setActiveRegion(regionId) {
    contentDisplay.innerHTML = generateContentHTML(regionId);

    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.region === regionId) {
            btn.classList.add('active');
        }
    });
}

function initializeNavigation() {
    Object.keys(regionData).forEach(regionId => {
        const data = regionData[regionId];
        
        const button = document.createElement('button');
        button.className = 'nav-btn';
        button.dataset.region = regionId;
        button.textContent = data.name;
        
        button.addEventListener('click', () => setActiveRegion(regionId));
        
        navContainer.appendChild(button);
    });
}

document.addEventListener('DOMContentLoaded', () => {
    initializeNavigation();
    
    if (navContainer.children.length > 0) {
        const firstRegionId = navContainer.children[0].dataset.region;
        setActiveRegion(firstRegionId);
    } else {
        contentDisplay.innerHTML = `<h2>Ошибка загрузки</h2><p>Не удалось создать кнопки регионов. Проверьте, правильно ли подключены файлы JS/CSS.</p>`;
    }
});