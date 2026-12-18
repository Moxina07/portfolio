document.addEventListener('DOMContentLoaded', () => {
    const projectsGrid = document.getElementById('projectsGrid');
    const filterBtns = document.querySelectorAll('.filter-btn');
    const contactForm = document.getElementById('contactForm');
    const contactResult = document.getElementById('contactResult');
    const messagesTableBody = document.getElementById('messagesTableBody');

    let currentFilter = 'all';

    // API mavjud bo'lmaganda (masalan, GitHub Pages'da) loyihalar uchun zaxira ro'yxat
    const FALLBACK_PROJECTS = [
        {
            category: 'web', badge_text: 'Web Sayt', badge_class: '',
            title: 'Grand Registon Hotel',
            description: 'Mehmonxona xizmatlari va xonalarni onlayn bron qilish tizimi. PHP va MySQL bazasiga ulangan.',
            tech_stack: 'HTML, CSS, JS, PHP, MySQL', project_url: '#',
            image_url: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80'
        },
        {
            category: 'web', badge_text: 'Web Sayt', badge_class: '',
            title: 'Edu-Kutubxona Tizimi',
            description: 'Elektron va an’anaviy kutubxona katalogi, kitoblarni onlayn band qilish va qoldiqni hisoblash.',
            tech_stack: 'HTML, CSS, JS, PHP, MySQL', project_url: '#',
            image_url: 'https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=800&q=80'
        },
        {
            category: 'desktop', badge_text: 'Desktop (C++)', badge_class: 'badge-gold',
            title: 'Sport Mashg‘ulotlari Kundaligi',
            description: 'Qt Creator va C++ yordamida yaratilgan shaxsiy mashg‘ulotlar va natijalarni kuzatish dasturi.',
            tech_stack: 'C++, Qt 6, SQLite', project_url: '#',
            image_url: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=800&q=80'
        },
        {
            category: 'cyber', badge_text: 'Kiberxavfsizlik', badge_class: 'badge-cyber',
            title: 'Network & PE Analyzer Lab',
            description: 'Tarmoq portlarini tahlil qilish va binar fayllarni reverse-engineering qilish bo‘yicha laboratoriya ishlari.',
            tech_stack: 'Linux, Nmap, IDA, C', project_url: '#',
            image_url: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=800&q=80'
        }
    ];

    async function fetchApi(url, options) {
        const res = await fetch(url, options);
        const text = await res.text();
        // PHP server javob bermasa (GitHub Pages'da xom PHP kodi qaytadi), xatolik sifatida qaramiz
        return JSON.parse(text);
    }

    // 1. Loyihalarni PHP/MySQL dan yuklash
    async function loadProjects() {
        try {
            const json = await fetchApi('api.php?action=projects');
            if (json.status === 'success' && Array.isArray(json.data)) {
                renderProjects(json.data);
            } else {
                renderProjects(FALLBACK_PROJECTS);
            }
        } catch (err) {
            // XAMPP mavjud bo'lmasa (masalan, GitHub Pages) statik ro'yxatni ko'rsatamiz
            renderProjects(FALLBACK_PROJECTS);
        }
    }

    function renderProjects(projects) {
        projectsGrid.innerHTML = '';
        projects.forEach(proj => {
            const card = document.createElement('div');
            card.className = 'project-card';
            card.setAttribute('data-category', proj.category);
            if (currentFilter !== 'all' && proj.category !== currentFilter) {
                card.style.display = 'none';
            }

            card.innerHTML = `
                <img src="${proj.image_url}" alt="${proj.title}">
                <div class="project-info">
                    <span class="badge ${proj.badge_class || ''}">${proj.badge_text}</span>
                    <h3>${proj.title}</h3>
                    <p>${proj.description}</p>
                    <div class="project-footer">
                        <span class="tech-stack">${proj.tech_stack}</span>
                        <a href="${proj.project_url}" class="btn btn-outline">Batafsil</a>
                    </div>
                </div>
            `;
            projectsGrid.appendChild(card);
        });
    }

    // 2. Loyihalarni toifa bo'yicha saralash
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentFilter = btn.getAttribute('data-filter');

            document.querySelectorAll('.project-card').forEach(card => {
                if (currentFilter === 'all' || card.getAttribute('data-category') === currentFilter) {
                    card.style.display = 'flex';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });

    // 3. Bazadagi xabarlarni yuklash
    async function loadMessages() {
        try {
            const json = await fetchApi('api.php?action=messages');
            if (json.status === 'success') {
                if (json.data.length === 0) {
                    messagesTableBody.innerHTML = '<tr><td colspan="5" style="text-align:center;">Hozircha xabarlar mavjud emas.</td></tr>';
                    return;
                }
                messagesTableBody.innerHTML = json.data.map(m => `
                    <tr>
                        <td><strong>#${m.message_code}</strong></td>
                        <td>${m.sender_name}</td>
                        <td>${m.sender_email}</td>
                        <td>${m.subject}</td>
                        <td>${m.message_text}</td>
                    </tr>
                `).join('');
            }
        } catch (err) {
            messagesTableBody.innerHTML = '<tr><td colspan="5" style="text-align:center;">Xabarlar faqat XAMPP (PHP + MySQL) muhitida ko‘rinadi.</td></tr>';
        }
    }

    // 4. Aloqa formasini PHP/MySQL ga yuborish
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const payload = {
            senderName: document.getElementById('senderName').value,
            senderEmail: document.getElementById('senderEmail').value,
            subject: document.getElementById('subject').value,
            messageText: document.getElementById('messageText').value
        };

        try {
            const response = await fetch('api.php', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });

            const raw = await response.text();
            let result;
            try {
                result = JSON.parse(raw);
            } catch (parseErr) {
                alert("Xabar yuborish faqat XAMPP (Apache + MySQL) muhitida ishlaydi.");
                return;
            }

            if (result.status === 'success') {
                const m = result.data;
                contactResult.innerHTML = `
                    <h4>✅ ${result.message}</h4>
                    <p><strong>Xabar kodi:</strong> #${m.message_code}</p>
                    <p><strong>Yuboruvchi:</strong> ${m.sender_name} (${m.sender_email})</p>
                    <p><strong>Mavzu:</strong> ${m.subject}</p>
                `;
                contactResult.classList.remove('hidden');
                contactForm.reset();
                loadMessages();
            } else {
                alert('Xatolik: ' + result.message);
            }
        } catch (err) {
            alert("Server bilan aloqa o'rnatilmadi. Sayt XAMPP (Apache va MySQL) muhitida ishlashi kerak.");
        }
    });

    // Dastlabki yuklash
    loadProjects();
    loadMessages();
});
