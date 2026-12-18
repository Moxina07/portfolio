document.addEventListener('DOMContentLoaded', () => {
    const projectsGrid = document.getElementById('projectsGrid');
    const filterBtns = document.querySelectorAll('.filter-btn');
    const contactForm = document.getElementById('contactForm');
    const contactResult = document.getElementById('contactResult');
    const messagesTableBody = document.getElementById('messagesTableBody');

    let currentFilter = 'all';

    // 1. Loyihalarni PHP/MySQL dan yuklash
    async function loadProjects() {
        try {
            const res = await fetch('api.php?action=projects');
            const json = await res.json();
            if (json.status === 'success' && Array.isArray(json.data)) {
                renderProjects(json.data);
            }
        } catch (err) {
            console.error('Loyihalarni yuklashda xatolik:', err);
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
            const res = await fetch('api.php?action=messages');
            const json = await res.json();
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
            messagesTableBody.innerHTML = '<tr><td colspan="5" style="text-align:center;color:red;">XAMPP / MySQL ulanishini tekshiring!</td></tr>';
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

            const result = await response.json();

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
            alert("Server bilan aloqa o'rnatilmadi. XAMPP da Apache va MySQL yoqilganligini tekshiring.");
        }
    });

    // Dastlabki yuklash
    loadProjects();
    loadMessages();
});
