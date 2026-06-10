// ===== ФОН МАТРИЦЫ =====
document.addEventListener("DOMContentLoaded", () => {
  const canvas = document.getElementById('matrix');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let fontSize = 16;
  let columns = 0;
  let drops = [];
  const chars = '01アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲンガギグゲゴザジズゼゾダヂヅデドABCDEFGHIJKLMNOPQRSTUVWXYZ';

  function setupMatrix() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    columns = Math.floor(canvas.width / fontSize);
    drops = Array(columns).fill(0).map(() => Math.floor(Math.random() * -40));
  }

  function drawMatrix() {
    ctx.fillStyle = 'rgba(0, 0, 0, 0.08)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#00ff41';
    ctx.font = `${fontSize}px monospace`;

    for (let i = 0; i < drops.length; i++) {
      const text = chars[Math.floor(Math.random() * chars.length)];
      const x = i * fontSize;
      const y = drops[i] * fontSize;
      ctx.fillText(text, x, y);

      if (y > canvas.height && Math.random() > 0.975) {
        drops[i] = Math.floor(Math.random() * -25);
      }
      drops[i]++;
    }
  }

  setupMatrix();
  setInterval(drawMatrix, 50);
  window.addEventListener('resize', setupMatrix);
});

// ===== НАВИГАЦИЯ ПО ВКЛАДКАМ =====
function switchTab(tabId) {
  document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
  const target = document.getElementById(tabId);
  if (target) target.classList.add('active');
  const btn = document.querySelector(`.nav-btn[data-tab="${tabId}"]`);
  if (btn) btn.classList.add('active');
}

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const tabId = btn.getAttribute('data-tab');
      if (tabId) switchTab(tabId);
    });
  });
});

// ===== КНОПКА КОПИРОВАНИЯ =====
function copyCode(btn) {
  const block = btn.closest('.code-block');
  const pre = block ? block.querySelector('pre') : null;
  const code = pre ? pre.textContent : '';
  navigator.clipboard.writeText(code).then(() => {
    btn.textContent = 'Скопировано! ✅';
    setTimeout(() => btn.textContent = 'Копировать', 1800);
  }).catch(() => {
    btn.textContent = 'Ошибка';
    setTimeout(() => btn.textContent = 'Копировать', 1800);
  });
}

// ===== ЭСКАПИРОВАНИЕ HTML =====
function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

// ===== ВНЕШНЯЯ НАВИГАЦИЯ =====
function goToCurso(){
  window.open("https://purplemurasaki38.github.io/AXIOM-CURSO-JAVASCRIPT-ELITE/", '_blank');
}

function goToKali(){
  window.open("https://purplemurasaki38.github.io/palacio-axiom-instalacao-kali-linux/", '_blank');
}

// ===== 40 МОДУЛЕЙ КУРСА (НА РУССКОМ) =====
const modules = [
  { title: 'М1: Основы HTML', content: '<!DOCTYPE html>\n<html>\n<head><title>Моя страница</title></head>\n<body>\n    <h1>Привет, мир!</h1>\n    <p>Первая веб-страница</p>\n</body>\n</html>' },
  { title: 'М2: Структура HTML', content: '<html>\n<head>\n    <meta charset="UTF-8">\n    <title>Заголовок</title>\n</head>\n<body>\n    <header><h1>Шапка</h1></header>\n    <main>\n        <section><h2>Раздел</h2></section>\n    </main>\n    <footer>Подвал © 2026</footer>\n</body>' },
  { title: 'М3: Текст и Списки', content: '<h1>Заголовок</h1>\n<h2>Подзаголовок</h2>\n<p>Пример абзаца</p>\n<ul>\n  <li>Пункт 1</li>\n  <li>Пункт 2</li>\n</ul>' },
  { title: 'М4: Ссылки и Изображения', content: '<a href="https://example.com">Открыть сайт</a>\n<img src="image.png" alt="Описание">' },
  { title: 'М5: Формы', content: '<form>\n  <input type="text" placeholder="Ваше имя">\n  <input type="email" placeholder="Ваша почта">\n  <button>Отправить</button>\n</form>' },
  { title: 'М6: Основы CSS', content: 'body {\n  background: #000;\n  color: #00ff41;\n}' },
  { title: 'М7: Классы и ID', content: '<div id="app" class="panel green"></div>' },
  { title: 'М8: Flexbox', content: '.container {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n}' },
  { title: 'М9: Grid', content: '.grid {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 12px;\n}' },
  { title: 'М10: Адаптивность', content: '@media (max-width: 768px) {\n  .grid {\n    grid-template-columns: 1fr;\n  }\n}' },
  { title: 'М11: Основы JS', content: "console.log('Привет, мир');\nalert('AXIOM запущен');" },
  { title: 'М12: Переменные', content: 'let name = "Axiom";\nconst year = 2026;' },
  { title: 'М13: Функции', content: 'function greet(name) {\n  return "Привет, " + name;\n}' },
  { title: 'М14: Условия', content: "if (password === 'spadas') {\n  console.log('Доступ разрешён');\n}" },
  { title: 'М15: Циклы', content: 'for (let i = 0; i < 5; i++) {\n  console.log(i);\n}' },
  { title: 'М16: Массивы', content: "const tools = ['nmap', 'hydra', 'sqlmap'];" },
  { title: 'М17: Объекты', content: 'const student = {\n  name: "Feiir",\n  level: "elite"\n};' },
  { title: 'М18: DOM', content: "document.getElementById('app').textContent = 'Онлайн';" },
  { title: 'М19: События', content: 'button.addEventListener("click", () => {\n  console.log("нажато");\n});' },
  { title: 'М20: innerHTML', content: "container.innerHTML = '<h2>Курс загружен</h2>';" },
  { title: 'М21: createElement', content: "const div = document.createElement('div');\ndiv.textContent = 'Новый блок';" },
  { title: 'М22: classList', content: "element.classList.add('active');" },
  { title: 'М23: setTimeout', content: "setTimeout(() => console.log('выполнено'), 1000);" },
  { title: 'М24: setInterval', content: "setInterval(() => console.log('тик'), 1000);" },
  { title: 'М25: Fetch', content: "fetch('/api')\n  .then(res => res.json())\n  .then(data => console.log(data));" },
  { title: 'М26: Async/Await', content: "async function load() {\n  const res = await fetch('/api');\n  return res.json();\n}" },
  { title: 'М27: LocalStorage', content: "localStorage.setItem('course', 'AXIOM');" },
  { title: 'М28: JSON', content: "const text = JSON.stringify({ name: 'Axiom' });" },
  { title: 'М29: URL и Параметры', content: 'const url = new URL(window.location.href);' },
  { title: 'М30: Import/Export', content: "export function start() {}\nimport { start } from './app.js';" },
  { title: 'М31: Классы JS', content: 'class Course {\n  constructor(name) {\n    this.name = name;\n  }\n}' },
  { title: 'М32: Основа SPA', content: "function switchScreen(id) {\n  document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));\n  document.getElementById(id).classList.add('active');\n}" },
  { title: 'М33: UI Терминала', content: "const commands = { help: 'список', clear: '' };" },
  { title: 'М34: Анимация Матрицы', content: "const chars = 'アイウエオ01';" },
  { title: 'М35: Роскошные Карточки', content: '.tool-card:hover {\n  transform: translateY(-8px);\n}' },
  { title: 'М36: Безопасность Фронтенда', content: '// Никогда не доверяйте только фронтенду\n// Валидируйте также на сервере' },
  { title: 'М37: Отладка', content: 'console.table([{ bug: false, module: 37 }]);' },
  { title: 'М38: Деплой', content: 'git add .\ngit commit -m "курс обновлён"\ngit push' },
  { title: 'М39: Интегрированный Проект', content: '// HTML + CSS + JS + терминал + вкладки + эффекты' },
  { title: 'М40: Финальный Проект', content: '// Полноценное SPA с API + Инструменты Пентеста\nclass AxiomApp {\n    constructor() {\n        this.init();\n    }\n\n    async bruteForce(target, wordlist) {\n        // Реальный брутфорс через Fetch\n        for(let pass of wordlist) {\n            const res = await fetch(target, {\n                method: "POST",\n                body: new FormData().append("password", pass)\n            });\n            if(res.ok) return pass;\n        }\n    }\n}' }
];

function loadModules() {
  const container = document.getElementById('modulos-container');
  if (!container) return;
  container.innerHTML = '';

  modules.forEach((mod, i) => {
    const div = document.createElement('div');
    div.className = 'modulo-item';
    div.innerHTML = `
      <div class="mod-title">${escapeHtml(mod.title)}</div>
      <div class="mod-desc">${escapeHtml(mod.content.substring(0, 80))}${mod.content.length > 80 ? '...' : ''}</div>
    `;
    container.appendChild(div);
  });
}

document.addEventListener('DOMContentLoaded', loadModules);

// ===== ЭМУЛЯТОР ТЕРМИНАЛА =====
document.addEventListener('DOMContentLoaded', () => {
  const termOutput = document.getElementById('terminal-output');
  const termInput = document.getElementById('terminal-input');
  const promptElement = document.getElementById('terminal-prompt');
  if (!termOutput || !termInput) return;

  let commandHistory = [];
  let historyIndex = -1;
  let currentDir = '/home/axiom/palace';

  const fakeFileSystem = {
    '/home/axiom/palace': ['kali_tools', 'pentest', 'webdev', 'jobs', 'scripts', 'README.txt'],
    '/home/axiom/palace/kali_tools': ['nmap.txt', 'hydra.txt', 'sqlmap.txt'],
    '/home/axiom/palace/pentest': ['recon.md', 'scan.md', 'exploit.md'],
    '/home/axiom/palace/webdev': ['index.html', 'style.css', 'script.js'],
    '/home/axiom/palace/jobs': ['bugbounty.txt', 'freelance.txt'],
    '/home/axiom/palace/scripts': ['automation.js', 'matrix.js']
  };

  const fakeFiles = {
    '/home/axiom/palace/README.txt': 'AXIOM PALACE\nПремиальная онлайн-сборка.\nВведите help для начала.',
    '/home/axiom/palace/kali_tools/nmap.txt': 'nmap -> сканер сети и портов',
    '/home/axiom/palace/kali_tools/hydra.txt': 'hydra -> известный инструмент тестирования аутентификации',
    '/home/axiom/palace/kali_tools/sqlmap.txt': 'sqlmap -> автоматизация тестирования SQL',
    '/home/axiom/palace/pentest/recon.md': 'Фаза 1: разведка.',
    '/home/axiom/palace/pentest/scan.md': 'Фаза 2: сканирование.',
    '/home/axiom/palace/pentest/exploit.md': 'Фаза 3: эксплуатация в контролируемой лаборатории.',
    '/home/axiom/palace/webdev/index.html': '<html>Курс AXIOM</html>',
    '/home/axiom/palace/webdev/style.css': 'body { background: black; color: #00ff41; }',
    '/home/axiom/palace/webdev/script.js': 'console.log("Axiom загружен")',
    '/home/axiom/palace/jobs/bugbounty.txt': 'Bug bounty: платформы, отчёты и непрерывное обучение.',
    '/home/axiom/palace/jobs/freelance.txt': 'Фриланс: портфолио, контракты и выполнение работ.',
    '/home/axiom/palace/scripts/automation.js': 'function automate(){ return "готово"; }',
    '/home/axiom/palace/scripts/matrix.js': 'const chars = "アイウエオ01";'
  };

  const termCommands = {
    help: [
      'Доступные команды:',
      'help, whoami, ls, pwd, cd, cat, tree, clear, banner, kali, matrix, status, date, echo, history, sudo, uname, id, neofetch, nmap, hydra, sqlmap, nikto'
    ],
    banner: [
      '╔══════════════════════════════╗',
      '║      AXIOM PALACE            ║',
      '║   МАТРИЧНЫЙ ТЕРМИНАЛ ДЕЛЮКС  ║',
      '╚══════════════════════════════╝'
    ],
    whoami: ['axiom[pentester]'],
    pwd: () => [currentDir],
    ls: () => [resolveDirectory(currentDir).join('  ') || '(пусто)'],
    tree: () => renderTree(currentDir),
    kali: ['Профиль Kali загружен: разведка / веб / скрипты / практика'],
    matrix: ['Состояние наложения матрицы: ОНЛАЙН', 'Японский иероглифический дождь: АКТИВЕН'],
    status: ['ЦП: 12%', 'ОЗУ: 41%', 'Сигнал: СТАБИЛЬНЫЙ', 'Тема: AXIOM РОСКОШНАЯ МАТРИЦА'],
    date: () => [new Date().toLocaleString('ru-RU')],
    uname: ['AxiomOS 5.0 Deluxe Matrix x86_64'],
    id: ['uid=1000(axiom) gid=1000(palace) группы=1000(palace),27(sudo),998(matrix)'],
    neofetch: [
      'AXIOM OS',
      '-----------',
      'Тема: Matrix Deluxe',
      'Оболочка: axiom-terminal',
      'Пакетов: 1337',
      'Время работы: 99ч'
    ],
    nmap: ['Сканирование Nmap: 22/ssh 80/http 443/https открыты'],
    hydra: ['Брутфорс Hydra: admin:spadas'],
    sqlmap: ['sqlmap: конечная точка проанализирована | параметры обнаружены'],
    nikto: ['Nikto: заголовки проанализированы | общие каталоги проверены'],
    sudo: ['[sudo] пароль для axiom: ********', 'Права предоставлены в демо-режиме.']
  };

  function resolvePath(inputPath = '') {
    if (!inputPath || inputPath === '.') return currentDir;
    if (inputPath === '~') return '/home/axiom/palace';

    let base = inputPath.startsWith('/') ? inputPath : `${currentDir}/${inputPath}`;
    const parts = base.split('/');
    const stack = [];

    for (const part of parts) {
      if (!part || part === '.') continue;
      if (part === '..') {
        stack.pop();
      } else {
        stack.push(part);
      }
    }

    return '/' + stack.join('/');
  }

  function resolveDirectory(path) {
    return fakeFileSystem[path] || [];
  }

  function renderTree(path) {
    const lines = [path];
    const entries = resolveDirectory(path);

    entries.forEach((entry, index) => {
      const branch = index === entries.length - 1 ? '└──' : '├──';
      lines.push(`${branch} ${entry}`);
    });

    return lines;
  }

  function getPrompt() {
    const shortDir = currentDir.replace('/home/axiom', '~');
    return `axiom@palace:${shortDir}$`;
  }

  function syncPrompt() {
    if (promptElement) promptElement.textContent = getPrompt();
  }

  function printLine(text, type = 'response') {
    const div = document.createElement('div');
    div.className = 'line ' + type;
    div.textContent = text;
    termOutput.appendChild(div);
    termOutput.scrollTop = termOutput.scrollHeight;
  }

  function bootTerminal() {
    printLine('Инициализация терминала AXIOM...', 'system');
    printLine('Загрузка модулей делюкс...', 'system');
    printLine('Введите help для списка доступных команд.', 'system');
    printLine('', 'system');
    syncPrompt();
  }
  bootTerminal();

  function handleCd(arg) {
    const target = resolvePath(arg || '~');
    if (fakeFileSystem[target]) {
      currentDir = target;
      syncPrompt();
      return [];
    }
    return ['Каталог не найден'];
  }

  function handleCat(arg) {
    if (!arg) return ['Использование: cat имя_файла'];
    const target = resolvePath(arg);
    if (fakeFiles[target]) {
      return fakeFiles[target].split('\n');
    }
    return ['Файл не найден'];
  }

  function handleEcho(args) {
    return [args.join(' ') || ''];
  }

  function handleHistory() {
    if (!commandHistory.length) return ['История пуста'];
    return commandHistory.map((cmd, index) => `${index + 1}  ${cmd}`);
  }

  function getCommandNames() {
    return [...Object.keys(termCommands), 'cd', 'cat', 'echo', 'history'].sort();
  }

  function autocompleteCommand(value) {
    const trimmed = value.trim();
    if (!trimmed) return;
    const names = getCommandNames();
    const matches = names.filter(name => name.startsWith(trimmed));

    if (matches.length === 1) {
      termInput.value = matches[0];
    } else if (matches.length > 1) {
      printLine(matches.join('    '), 'system');
    }
  }

  async function executeCommand(raw) {
    const parts = raw.trim().split(/\s+/);
    const cmd = (parts[0] || '').toLowerCase();
    const args = parts.slice(1);

    if (!cmd) return;

    if (cmd === 'clear') {
      termOutput.innerHTML = '';
      return;
    }

    if (cmd === 'cd') {
      const response = handleCd(args[0]);
      response.forEach(line => printLine(line, line === 'Каталог не найден' ? 'error' : 'response'));
      return;
    }

    if (cmd === 'cat') {
      handleCat(args[0]).forEach(line => {
        const isError = line === 'Файл не найден' || line === 'Использование: cat имя_файла';
        printLine(line, isError ? 'error' : 'response');
      });
      return;
    }

    if (cmd === 'echo') {
      handleEcho(args).forEach(line => printLine(line, 'response'));
      return;
    }

    if (cmd === 'history') {
      handleHistory().forEach(line => printLine(line, 'response'));
      return;
    }

    if (termCommands[cmd]) {
      const result = typeof termCommands[cmd] === 'function' ? termCommands[cmd]() : termCommands[cmd];
      result.forEach(line => printLine(line, 'response'));
    } else {
      printLine('Команда не найдена', 'error');
    }
  }

  termInput.addEventListener('keydown', async (e) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      autocompleteCommand(termInput.value);
      return;
    }

    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (!commandHistory.length) return;
      if (historyIndex < 0) historyIndex = commandHistory.length - 1;
      else historyIndex = Math.max(0, historyIndex - 1);
      termInput.value = commandHistory[historyIndex] || '';
      return;
    }

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (!commandHistory.length) return;
      if (historyIndex < commandHistory.length - 1) {
        historyIndex++;
        termInput.value = commandHistory[historyIndex] || '';
      } else {
        historyIndex = -1;
        termInput.value = '';
      }
      return;
    }

    if (e.key !== 'Enter') return;

    const raw = termInput.value;
    const trimmed = raw.trim();

    printLine(`${getPrompt()} ${raw}`, 'command');

    if (trimmed) commandHistory.push(trimmed);
    historyIndex = -1;
    await executeCommand(raw);
    termInput.value = '';
  });
});

// ===== ВИЗУАЛЬНАЯ ДЕМО КЕЙЛОГГЕРА =====
let keyloggerStarted = false;
let keys = [];

function renderKeylog() {
  const target = document.getElementById('keylog-output');
  if (!target) return;
  target.innerHTML = `<pre>${escapeHtml(keys.join(' ')) || 'Ожидание нажатий...'}</pre>`;
}

function startKeylogger() {
  if (keyloggerStarted) {
    alert('Визуальный кейлоггер уже активен на панели.');
    return;
  }

  keyloggerStarted = true;
  renderKeylog();

  document.addEventListener('keydown', (e) => {
    const toolsSection = document.getElementById('tools');
    if (!toolsSection || !toolsSection.classList.contains('active')) return;
    if (e.target && (e.target.id === 'terminal-input' || e.target.id === 'brute-target')) return;
    const key = e.key === ' ' ? '[пробел]' : e.key;
    keys.push(key);
    keys = keys.slice(-120);
    renderKeylog();
  });

  alert('Визуальный кейлоггер АКТИВЕН - Нажимайте любые клавиши на этой вкладке!');
}

// ===== ВИЗУАЛЬНАЯ СИМУЛЯЦИЯ БРУТФОРСА =====
async function startBrute() {
  const targetInput = document.getElementById('brute-target');
  const output = document.getElementById('brute-output');
  if (!targetInput || !output) return;

  const target = targetInput.value.trim() || 'http://target.com/login';
  const wordlist = ['admin', 'password', '123456', 'spadas', 'root', 'test'];

  output.innerHTML = `<pre>Запуск визуальной симуляции для: ${escapeHtml(target)}\n</pre>`;

  for (const pass of wordlist) {
    await new Promise(resolve => setTimeout(resolve, 380));
    output.innerHTML += `<div>Попытка: <strong>${escapeHtml(pass)}</strong> - Статус: 401 (симуляция)</div>`;
    output.scrollTop = output.scrollHeight;
  }

  output.innerHTML += `<div style="margin-top:10px; color:#7bff9f;">Симуляция завершена. Интерфейс готов к занятию.</div>`;
}