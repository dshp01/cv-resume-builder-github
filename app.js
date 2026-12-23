const STORAGE_KEY = 'cv_resume_builder_v1';

const ICONS = {
  location: `<svg class="cv-contact-icon" width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z"/></svg>`,
  phone: `<svg class="cv-contact-icon" width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2z"/></svg>`,
  email: `<svg class="cv-contact-icon" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="12" r="4"/><path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-3.92 7.94"/></svg>`,
  website: `<svg class="cv-contact-icon" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>`,
  skills: `<svg class="cv-section-icon" width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>`,
  interests: `<svg class="cv-section-icon" width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>`,
  languages: `<svg class="cv-section-icon" width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M12.87 15.07l-2.54-2.51.03-.03A17.52 17.52 0 0 0 14.07 6H17V4h-7V2H8v2H1v2h11.17C11.5 7.92 10.44 9.75 9 11.35 8.07 10.32 7.3 9.19 6.69 8h-2c.73 1.63 1.73 3.17 2.98 4.56l-5.09 5.02L4 19l5-5 3.11 3.11.76-2.04zM18.5 10h-2L12 22h2l1.12-3h4.75L21 22h2l-4.5-12zm-2.62 7l1.62-4.33L19.12 17h-3.24z"/></svg>`,
  objective: `<svg class="cv-section-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/><line x1="12" y1="2" x2="12" y2="5"/><line x1="12" y1="19" x2="12" y2="22"/><line x1="2" y1="12" x2="5" y2="12"/><line x1="19" y1="12" x2="22" y2="12"/></svg>`,
  experience: `<svg class="cv-section-icon" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M20 6h-4V4c0-1.1-.9-2-2-2h-4c-1.1 0-2 .9-2 2v2H4c-1.1 0-2 .9-2 2v11c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2zm-6 0h-4V4h4v2z"/></svg>`,
  education: `<svg class="cv-section-icon" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 3L1 9l11 6 9-4.91V17h2V9L12 3zm0 13.09L5.5 12.5V16c0 2.21 2.91 4 6.5 4s6.5-1.79 6.5-4v-3.5L12 16.09z"/></svg>`,
  projects: `<svg class="cv-section-icon" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2c2.5 2.5 4 6 4 10h-8c0-4 1.5-7.5 4-10zm-4 12h8l2 4H6l2-4zm2 6h4v2h-4v-2z"/></svg>`,
  achievements: `<svg class="cv-section-icon" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a6 6 0 0 0-6 6c0 2.22 1.21 4.15 3 5.19V22l3-2 3 2v-8.81c1.79-1.04 3-2.97 3-5.19a6 6 0 0 0-6-6z"/></svg>`,
  activities: `<svg class="cv-section-icon" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M20.5 11H19V7c0-1.1-.9-2-2-2h-4V3.5a2.5 2.5 0 0 0-5 0V5H4c-1.1 0-2 .9-2 2v3.8h1.5a2.5 2.5 0 0 1 0 5H2V20c0 1.1.9 2 2 2h3.8v-1.5a2.5 2.5 0 0 1 5 0V22H17c1.1 0 2-.9 2-2v-4h1.5a2.5 2.5 0 0 0 0-5z"/></svg>`,
  additional: `<svg class="cv-section-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>`
};

function getSampleData() {
  return {
    mode: 'cv',
    personal: {
      name: 'ALEX MORGAN',
      headline: '',
      photo: '',
      photoRemoved: false,
      address: '123 Maple Street, Suite 4B\nAustin, TX 78701',
      phone: '+1 (555) 234-5678',
      email: 'alex.morgan@example.com',
      website: ''
    },
    objective: 'Detail-oriented Computer Science & Biotechnology student with hands-on experience in data analysis, lab workflows, and full-stack web development, seeking opportunities to contribute to innovative technical teams.',
    skills: [
      'Data analysis & visualization (Python, Excel, Google Sheets)',
      'Web development (HTML, CSS, JavaScript, Flask)',
      'Research & technical report writing',
      'Project prototyping & troubleshooting',
      'Teamwork, leadership & time management'
    ],
    interests: [
      'Open-source software & AI tools',
      'Strength training & endurance sports',
      'Science fairs & technical workshops'
    ],
    languages: [
      'English (Fluent)',
      'Spanish (Conversational)'
    ],
    experience: [
      {
        title: 'City General Research Lab',
        subtitle: 'Laboratory Intern',
        date: 'May 2024 - Aug 2024',
        meta: 'Central Diagnostics Unit',
        bullets: 'Assisted in sample preparation, data logging, and routine diagnostic procedures\nMaintained equipment calibration logs and followed strict safety protocols'
      }
    ],
    education: [
      {
        title: 'State University of Technology',
        subtitle: 'B.S. in Computer Science',
        date: '2022 - 2026',
        grade: 'GPA: 3.8 / 4.0'
      },
      {
        title: 'Oakridge High School',
        subtitle: 'High School Diploma (STEM Track)',
        date: '2022',
        grade: '92%'
      }
    ],
    projects: [
      {
        title: 'Smart Energy Monitor',
        description: 'Built a microcontroller-based energy usage tracker with a live web dashboard.',
        bullets: 'Designed circuit prototype and sensor calibration\nImplemented real-time logging and CSV export'
      }
    ],
    achievements: [
      '1st Place — Regional Science & Innovation Fair (2023)',
      'Dean\'s List — State University of Technology (2023, 2024)'
    ],
    activities: [
      'Core Member — University AI & Robotics Club (2023 – Present)',
      'Volunteer Tutor — Community STEM Workshop (2022)'
    ],
    additional: 'Passionate about bridging software engineering and applied sciences through practical, user-centered projects.',
    customSections: [],
    hiddenSections: {}
  };
}

function getEmptyData() {
  return {
    mode: 'cv',
    personal: { name: '', headline: '', photo: '', photoRemoved: true, address: '', phone: '', email: '', website: '' },
    objective: '',
    skills: [],
    interests: [],
    languages: [],
    experience: [],
    education: [],
    projects: [],
    achievements: [],
    activities: [],
    additional: '',
    customSections: [],
    hiddenSections: {}
  };
}

function normalizeState(raw) {
  const base = getEmptyData();
  const s = Object.assign({}, base, raw || {});
  s.personal = Object.assign({}, base.personal, (raw && raw.personal) || {});
  s.skills = Array.isArray(s.skills) ? s.skills : [];
  s.interests = Array.isArray(s.interests) ? s.interests : [];
  s.languages = Array.isArray(s.languages) ? s.languages : [];
  s.experience = Array.isArray(s.experience) ? s.experience : [];
  s.education = Array.isArray(s.education) ? s.education : [];
  s.projects = Array.isArray(s.projects) ? s.projects : [];
  s.achievements = Array.isArray(s.achievements) ? s.achievements : [];
  s.activities = Array.isArray(s.activities) ? s.activities : [];
  s.customSections = Array.isArray(s.customSections) ? s.customSections : [];
  s.hiddenSections = (s.hiddenSections && typeof s.hiddenSections === 'object') ? s.hiddenSections : {};
  return s;
}

let state = loadState();
let zoomLevel = 100;
const collapsedSections = new Set([
  'objective', 'skills', 'experience', 'education', 'projects',
  'achievements', 'activities', 'interests', 'languages', 'additional'
]);
const bulkEditKeys = new Set();

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const normalized = normalizeState(JSON.parse(raw));
      localStorage.setItem(STORAGE_KEY, JSON.stringify(normalized));
      return normalized;
    }
  } catch (e) {
    console.warn('Could not load saved state', e);
  }
  return getSampleData();
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {
    console.warn('Could not save state', e);
  }
}

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function nl2br(str) {
  return escapeHtml(str).replace(/\n/g, '<br>');
}

function getLines(text) {
  if (!text) return [];
  return String(text).split('\n');
}

function isHidden(key) {
  return Boolean(state.hiddenSections && state.hiddenSections[key]);
}

/* =========================================================
   RENDER LIVE PREVIEW (WITH INLINE EDITING & SCREEN CONTROLS)
   ========================================================= */
function renderPreview() {
  const sheet = document.getElementById('cvPreview');
  sheet.className = state.mode === 'resume' ? 'cv-sheet compact-mode' : 'cv-sheet';

  const p = state.personal;
  const photoHtml = p.photo
    ? `<div class="cv-photo-slot" onclick="triggerQuickPhoto()" title="Click to change photo">
         <img class="cv-photo" src="${escapeHtml(p.photo)}" alt="Profile Photo" />
         <div class="cv-photo-overlay no-print">Change<br>Photo</div>
       </div>`
    : `<div class="cv-photo-slot no-print" onclick="triggerQuickPhoto()" title="Click to upload photo">
         <div class="cv-photo-placeholder">
           <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
           <span>+ Add Photo</span>
         </div>
       </div>`;

  const contactItems = [];
  if (p.address.trim() || !p.name.trim()) {
    contactItems.push(`<div class="cv-contact-item">${ICONS.location}<div contenteditable="true" data-bind="personal.address" data-multiline="true" data-placeholder="Address">${nl2br(p.address)}</div></div>`);
  }
  if (p.phone.trim() || !p.name.trim()) {
    contactItems.push(`<div class="cv-contact-item">${ICONS.phone}<div contenteditable="true" data-bind="personal.phone" data-placeholder="Phone number">${escapeHtml(p.phone)}</div></div>`);
  }
  if (p.email.trim() || !p.name.trim()) {
    contactItems.push(`<div class="cv-contact-item">${ICONS.email}<div contenteditable="true" data-bind="personal.email" data-placeholder="Email address">${escapeHtml(p.email)}</div></div>`);
  }
  if (p.website && p.website.trim()) {
    contactItems.push(`<div class="cv-contact-item">${ICONS.website}<div contenteditable="true" data-bind="personal.website" data-placeholder="LinkedIn / Website">${escapeHtml(p.website)}</div></div>`);
  }

  const renderSideList = (key, title, icon, items) => {
    if (isHidden(key)) return '';
    const emptyClass = items.every(x => !x.trim()) ? ' no-print' : '';
    return `
      <div class="cv-side-section${emptyClass}">
        <div class="cv-section-header">
          <h2 class="cv-section-title">${icon}<span>${escapeHtml(title)}</span></h2>
          <button type="button" class="cv-inline-add no-print" onclick="addListItem('${key}', true)">+ Add</button>
        </div>
        <ul class="cv-side-list">
          ${items.map((item, idx) => `
            <li class="cv-side-list-item${item.trim() ? '' : ' cv-empty-item'}">
              <span contenteditable="true" data-list="${key}" data-idx="${idx}" data-placeholder="New item...">${escapeHtml(item)}</span>
              <button type="button" class="cv-inline-del no-print" onclick="removeListItem('${key}', ${idx})" title="Delete">&times;</button>
            </li>
          `).join('')}
        </ul>
      </div>
    `;
  };

  const renderBulletsHtml = (arrKey, itemIdx, bulletsText, customIdx = null) => {
    const lines = getLines(bulletsText);
    if (!lines.length) return '';
    const attr = customIdx !== null ? `data-custom-item="${customIdx}"` : `data-arr="${arrKey}"`;
    return `<ul class="cv-bullets">
      ${lines.map((l, bIdx) => `<li class="${l.trim() ? '' : 'cv-empty-bullet'}" contenteditable="true" ${attr} data-idx="${itemIdx}" data-bullet="${bIdx}" data-placeholder="Bullet point...">${escapeHtml(l)}</li>`).join('')}
    </ul>`;
  };

  const expHtml = isHidden('experience') ? '' : `
    <div class="cv-main-section${state.experience.length ? '' : ' no-print'}">
      <div class="cv-section-header">
        <h2 class="cv-section-title">${ICONS.experience}<span>Experience</span></h2>
        <button type="button" class="cv-inline-add no-print" onclick="addExperience(true)">+ Add</button>
      </div>
      <div class="cv-timeline">
        ${state.experience.map((item, idx) => `
          <div class="cv-timeline-item">
            <button type="button" class="cv-inline-del no-print" onclick="removeItem('experience', ${idx})" title="Remove entry">&times;</button>
            <div class="cv-item-top">
              <div class="cv-item-title" contenteditable="true" data-arr="experience" data-idx="${idx}" data-field="title" data-placeholder="Organization / Company">${escapeHtml(item.title)}</div>
              <div class="cv-item-date" contenteditable="true" data-arr="experience" data-idx="${idx}" data-field="date" data-placeholder="Date range">${escapeHtml(item.date)}</div>
            </div>
            ${(item.subtitle || !item.title) ? `<div class="cv-item-subtitle" contenteditable="true" data-arr="experience" data-idx="${idx}" data-field="subtitle" data-placeholder="Role / Title">${escapeHtml(item.subtitle)}</div>` : ''}
            ${item.meta ? `<div class="cv-item-meta" contenteditable="true" data-arr="experience" data-idx="${idx}" data-field="meta" data-placeholder="Department">${escapeHtml(item.meta)}</div>` : ''}
            ${renderBulletsHtml('experience', idx, item.bullets)}
            <button type="button" class="cv-inline-bullet-add no-print" onclick="addBulletToItem('experience', ${idx})">+ Add bullet</button>
          </div>
        `).join('')}
      </div>
    </div>
  `;

  const eduHtml = isHidden('education') ? '' : `
    <div class="cv-main-section${state.education.length ? '' : ' no-print'}">
      <div class="cv-section-header">
        <h2 class="cv-section-title">${ICONS.education}<span>Education</span></h2>
        <button type="button" class="cv-inline-add no-print" onclick="addEducation(true)">+ Add</button>
      </div>
      <div class="cv-timeline">
        ${state.education.map((item, idx) => `
          <div class="cv-timeline-item">
            <button type="button" class="cv-inline-del no-print" onclick="removeItem('education', ${idx})" title="Remove entry">&times;</button>
            <div class="cv-item-top">
              <div class="cv-item-title" contenteditable="true" data-arr="education" data-idx="${idx}" data-field="title" data-placeholder="School / University">${escapeHtml(item.title)}</div>
              <div class="cv-item-date" contenteditable="true" data-arr="education" data-idx="${idx}" data-field="date" data-placeholder="Year">${escapeHtml(item.date)}</div>
            </div>
            ${(item.subtitle || !item.title) ? `<div class="cv-item-subtitle" contenteditable="true" data-arr="education" data-idx="${idx}" data-field="subtitle" data-placeholder="Degree / Certificate">${escapeHtml(item.subtitle)}</div>` : ''}
            ${(item.grade || !item.title) ? `<div class="cv-item-subtitle" contenteditable="true" data-arr="education" data-idx="${idx}" data-field="grade" data-placeholder="Grade / Percentage">${escapeHtml(item.grade)}</div>` : ''}
          </div>
        `).join('')}
      </div>
    </div>
  `;

  const projHtml = isHidden('projects') ? '' : `
    <div class="cv-main-section${state.projects.length ? '' : ' no-print'}">
      <div class="cv-section-header">
        <h2 class="cv-section-title">${ICONS.projects}<span>Projects</span></h2>
        <button type="button" class="cv-inline-add no-print" onclick="addProject(true)">+ Add</button>
      </div>
      <div class="cv-timeline">
        ${state.projects.map((item, idx) => `
          <div class="cv-timeline-item">
            <button type="button" class="cv-inline-del no-print" onclick="removeItem('projects', ${idx})" title="Remove entry">&times;</button>
            <div class="cv-item-title" contenteditable="true" data-arr="projects" data-idx="${idx}" data-field="title" data-placeholder="Project title">${escapeHtml(item.title)}</div>
            ${(item.description || !item.title) ? `<p class="cv-item-desc" contenteditable="true" data-arr="projects" data-idx="${idx}" data-field="description" data-multiline="true" data-placeholder="Short project summary...">${escapeHtml(item.description)}</p>` : ''}
            ${renderBulletsHtml('projects', idx, item.bullets)}
            <button type="button" class="cv-inline-bullet-add no-print" onclick="addBulletToItem('projects', ${idx})">+ Add bullet</button>
          </div>
        `).join('')}
      </div>
    </div>
  `;

  const renderTimelineStrings = (key, title, icon, items) => {
    if (isHidden(key)) return '';
    const emptyClass = items.every(x => !x.trim()) ? ' no-print' : '';
    return `
      <div class="cv-main-section${emptyClass}">
        <div class="cv-section-header">
          <h2 class="cv-section-title">${icon}<span>${escapeHtml(title)}</span></h2>
          <button type="button" class="cv-inline-add no-print" onclick="addListItem('${key}', true)">+ Add</button>
        </div>
        <div class="cv-timeline">
          ${items.map((item, idx) => `
            <div class="cv-timeline-item${item.trim() ? '' : ' cv-empty-item'}">
              <button type="button" class="cv-inline-del no-print" onclick="removeListItem('${key}', ${idx})" title="Delete">&times;</button>
              <div class="cv-simple-entry" contenteditable="true" data-list="${key}" data-idx="${idx}" data-multiline="true" data-placeholder="New entry...">${escapeHtml(item)}</div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  };

  const renderCustomSection = (sec, sIdx, column) => {
    if (sec.column !== column || isHidden(`custom_${sec.id}`)) return '';
    const icon = ICONS[sec.icon] || ICONS.additional;

    if (sec.type === 'text') {
      const emptyClass = !String(sec.text || '').trim() ? ' no-print' : '';
      return `
        <div class="${column === 'sidebar' ? 'cv-side-section' : 'cv-main-section'}${emptyClass}">
          <div class="cv-section-header">
            <h2 class="cv-section-title">${icon}<span contenteditable="true" data-custom-title="${sIdx}">${escapeHtml(sec.title)}</span></h2>
          </div>
          <p class="cv-additional-text" contenteditable="true" data-custom-text="${sIdx}" data-multiline="true" data-placeholder="Write text here...">${escapeHtml(sec.text || '')}</p>
        </div>
      `;
    }

    if (sec.type === 'list') {
      const items = Array.isArray(sec.items) ? sec.items : [];
      const emptyClass = items.every(x => !String(x).trim()) ? ' no-print' : '';
      if (column === 'sidebar') {
        return `
          <div class="cv-side-section${emptyClass}">
            <div class="cv-section-header">
              <h2 class="cv-section-title">${icon}<span contenteditable="true" data-custom-title="${sIdx}">${escapeHtml(sec.title)}</span></h2>
              <button type="button" class="cv-inline-add no-print" onclick="addCustomListItem(${sIdx}, true)">+ Add</button>
            </div>
            <ul class="cv-side-list">
              ${items.map((item, idx) => `
                <li class="cv-side-list-item">
                  <span contenteditable="true" data-custom-list="${sIdx}" data-idx="${idx}" data-placeholder="New item...">${escapeHtml(item)}</span>
                  <button type="button" class="cv-inline-del no-print" onclick="removeCustomListItem(${sIdx}, ${idx})" title="Delete">&times;</button>
                </li>
              `).join('')}
            </ul>
          </div>
        `;
      }
      return `
        <div class="cv-main-section${emptyClass}">
          <div class="cv-section-header">
            <h2 class="cv-section-title">${icon}<span contenteditable="true" data-custom-title="${sIdx}">${escapeHtml(sec.title)}</span></h2>
            <button type="button" class="cv-inline-add no-print" onclick="addCustomListItem(${sIdx}, true)">+ Add</button>
          </div>
          <div class="cv-timeline">
            ${items.map((item, idx) => `
              <div class="cv-timeline-item">
                <button type="button" class="cv-inline-del no-print" onclick="removeCustomListItem(${sIdx}, ${idx})" title="Delete">&times;</button>
                <div class="cv-simple-entry" contenteditable="true" data-custom-list="${sIdx}" data-idx="${idx}" data-multiline="true" data-placeholder="New item...">${escapeHtml(item)}</div>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    }

    // timeline type
    const entries = Array.isArray(sec.entries) ? sec.entries : [];
    const emptyClass = entries.length ? '' : ' no-print';
    return `
      <div class="cv-main-section${emptyClass}">
        <div class="cv-section-header">
          <h2 class="cv-section-title">${icon}<span contenteditable="true" data-custom-title="${sIdx}">${escapeHtml(sec.title)}</span></h2>
          <button type="button" class="cv-inline-add no-print" onclick="addCustomTimelineEntry(${sIdx}, true)">+ Add</button>
        </div>
        <div class="cv-timeline">
          ${entries.map((item, idx) => `
            <div class="cv-timeline-item">
              <button type="button" class="cv-inline-del no-print" onclick="removeCustomTimelineEntry(${sIdx}, ${idx})" title="Remove">&times;</button>
              <div class="cv-item-top">
                <div class="cv-item-title" contenteditable="true" data-custom-item="${sIdx}" data-idx="${idx}" data-field="title" data-placeholder="Title">${escapeHtml(item.title)}</div>
                <div class="cv-item-date" contenteditable="true" data-custom-item="${sIdx}" data-idx="${idx}" data-field="date" data-placeholder="Date">${escapeHtml(item.date)}</div>
              </div>
              ${(item.subtitle || !item.title) ? `<div class="cv-item-subtitle" contenteditable="true" data-custom-item="${sIdx}" data-idx="${idx}" data-field="subtitle" data-placeholder="Subtitle">${escapeHtml(item.subtitle)}</div>` : ''}
              ${item.description ? `<p class="cv-item-desc" contenteditable="true" data-custom-item="${sIdx}" data-idx="${idx}" data-field="description" data-multiline="true" data-placeholder="Description">${escapeHtml(item.description)}</p>` : ''}
              ${renderBulletsHtml(null, idx, item.bullets, sIdx)}
              <button type="button" class="cv-inline-bullet-add no-print" onclick="addBulletToCustom(${sIdx}, ${idx})">+ Add bullet</button>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  };

  const sidebarCustomHtml = state.customSections.map((sec, idx) => renderCustomSection(sec, idx, 'sidebar')).join('');
  const mainCustomHtml = state.customSections.map((sec, idx) => renderCustomSection(sec, idx, 'main')).join('');

  const objEmptyClass = state.objective.trim() ? '' : ' no-print';
  const addEmptyClass = state.additional.trim() ? '' : ' no-print';

  sheet.innerHTML = `
    <div class="cv-header">
      ${photoHtml}
      <div class="cv-header-text">
        <h1 class="cv-name" contenteditable="true" data-bind="personal.name" data-placeholder="YOUR FULL NAME">${escapeHtml(p.name)}</h1>
        ${p.headline && p.headline.trim() ? `<p class="cv-headline" contenteditable="true" data-bind="personal.headline" data-placeholder="Professional Headline">${escapeHtml(p.headline)}</p>` : ''}
      </div>
    </div>
    <div class="cv-columns">
      <aside class="cv-sidebar">
        ${contactItems.length ? `<div class="cv-contact">${contactItems.join('')}</div>` : ''}
        ${renderSideList('skills', 'Skills', ICONS.skills, state.skills)}
        ${renderSideList('interests', 'Interests', ICONS.interests, state.interests)}
        ${renderSideList('languages', 'Languages', ICONS.languages, state.languages)}
        ${sidebarCustomHtml}
      </aside>
      <div class="cv-main">
        ${isHidden('objective') ? '' : `
          <div class="cv-main-section${objEmptyClass}">
            <h2 class="cv-section-title">${ICONS.objective}<span>Objective</span></h2>
            <p class="cv-objective-text" contenteditable="true" data-bind="objective" data-multiline="true" data-placeholder="Write your career objective or profile summary...">${escapeHtml(state.objective)}</p>
          </div>
        `}
        ${expHtml}
        ${eduHtml}
        ${projHtml}
        ${renderTimelineStrings('achievements', 'Achievements & Awards', ICONS.achievements, state.achievements)}
        ${renderTimelineStrings('activities', 'Activities', ICONS.activities, state.activities)}
        ${isHidden('additional') ? '' : `
          <div class="cv-main-section${addEmptyClass}">
            <h2 class="cv-section-title">${ICONS.additional}<span>Additional Information</span></h2>
            <p class="cv-additional-text" contenteditable="true" data-bind="additional" data-multiline="true" data-placeholder="Any additional information...">${escapeHtml(state.additional)}</p>
          </div>
        `}
        ${mainCustomHtml}
        <div class="cv-add-section-bar no-print">
          <button type="button" class="btn btn-ghost btn-sm" onclick="openCustomSectionModal()">+ Add New Section (Certifications, Volunteering, etc.)</button>
        </div>
      </div>
    </div>
  `;
}

/* =========================================================
   INLINE EDITING HANDLERS ON #cvPreview
   ========================================================= */
function syncEditorField(syncKey, value) {
  const target = document.querySelector(`[data-editor-sync="${syncKey}"]`);
  if (target && document.activeElement !== target) {
    target.value = value;
  }
}

function getEditableText(el) {
  if (el.dataset.multiline === 'true') {
    return el.innerText.replace(/\r\n/g, '\n').replace(/\n$/, '');
  }
  return el.innerText.replace(/[\r\n]+/g, ' ').trim();
}

function focusPreviewElement(selector, selectAll = false) {
  const el = document.querySelector(`#cvPreview ${selector}`);
  if (!el) return;
  el.focus();
  const range = document.createRange();
  range.selectNodeContents(el);
  if (!selectAll) range.collapse(false);
  const sel = window.getSelection();
  sel.removeAllRanges();
  sel.addRange(range);
}

const cvPreviewEl = document.getElementById('cvPreview');

cvPreviewEl.addEventListener('input', (e) => {
  const el = e.target.closest('[contenteditable="true"]');
  if (!el) return;
  const val = getEditableText(el);
  if (val.trim()) {
    el.classList.remove('cv-empty-bullet');
    const sec = el.closest('.cv-main-section, .cv-side-section');
    if (sec) sec.classList.remove('no-print');
    const itemWrap = el.closest('.cv-side-list-item, .cv-timeline-item');
    if (itemWrap) itemWrap.classList.remove('cv-empty-item');
  }

  if (el.dataset.bind) {
    const path = el.dataset.bind;
    if (path.startsWith('personal.')) {
      const k = path.split('.')[1];
      state.personal[k] = val;
    } else {
      state[path] = val;
    }
    saveState();
    syncEditorField(path, val);
    return;
  }

  if (el.dataset.list !== undefined) {
    const key = el.dataset.list;
    const idx = Number(el.dataset.idx);
    state[key][idx] = val;
    saveState();
    syncEditorField(`${key}.${idx}`, val);
    return;
  }

  if (el.dataset.arr !== undefined) {
    const arrKey = el.dataset.arr;
    const idx = Number(el.dataset.idx);
    if (el.dataset.bullet !== undefined) {
      const bIdx = Number(el.dataset.bullet);
      const lines = getLines(state[arrKey][idx].bullets);
      lines[bIdx] = val;
      state[arrKey][idx].bullets = lines.join('\n');
      saveState();
      syncEditorField(`${arrKey}.${idx}.bullets`, state[arrKey][idx].bullets);
    } else if (el.dataset.field) {
      state[arrKey][idx][el.dataset.field] = val;
      saveState();
      syncEditorField(`${arrKey}.${idx}.${el.dataset.field}`, val);
    }
    return;
  }

  if (el.dataset.customTitle !== undefined) {
    const sIdx = Number(el.dataset.customTitle);
    state.customSections[sIdx].title = val;
    saveState();
    syncEditorField(`custom.${sIdx}.title`, val);
    return;
  }

  if (el.dataset.customText !== undefined) {
    const sIdx = Number(el.dataset.customText);
    state.customSections[sIdx].text = val;
    saveState();
    syncEditorField(`custom.${sIdx}.text`, val);
    return;
  }

  if (el.dataset.customList !== undefined) {
    const sIdx = Number(el.dataset.customList);
    const idx = Number(el.dataset.idx);
    state.customSections[sIdx].items[idx] = val;
    saveState();
    syncEditorField(`custom.${sIdx}.items.${idx}`, val);
    return;
  }

  if (el.dataset.customItem !== undefined) {
    const sIdx = Number(el.dataset.customItem);
    const idx = Number(el.dataset.idx);
    const item = state.customSections[sIdx].entries[idx];
    if (el.dataset.bullet !== undefined) {
      const bIdx = Number(el.dataset.bullet);
      const lines = getLines(item.bullets);
      lines[bIdx] = val;
      item.bullets = lines.join('\n');
      saveState();
      syncEditorField(`custom.${sIdx}.entries.${idx}.bullets`, item.bullets);
    } else if (el.dataset.field) {
      item[el.dataset.field] = val;
      saveState();
      syncEditorField(`custom.${sIdx}.entries.${idx}.${el.dataset.field}`, val);
    }
  }
});

cvPreviewEl.addEventListener('keydown', (e) => {
  const el = e.target.closest('[contenteditable="true"]');
  if (!el) return;

  if (e.key === 'Enter' && !e.shiftKey) {
    if (el.dataset.list !== undefined) {
      e.preventDefault();
      const key = el.dataset.list;
      const idx = Number(el.dataset.idx);
      state[key].splice(idx + 1, 0, '');
      saveState();
      renderEditor();
      renderPreview();
      focusPreviewElement(`[data-list="${key}"][data-idx="${idx + 1}"]`);
      return;
    }

    if (el.dataset.customList !== undefined) {
      e.preventDefault();
      const sIdx = Number(el.dataset.customList);
      const idx = Number(el.dataset.idx);
      state.customSections[sIdx].items.splice(idx + 1, 0, '');
      saveState();
      renderEditor();
      renderPreview();
      focusPreviewElement(`[data-custom-list="${sIdx}"][data-idx="${idx + 1}"]`);
      return;
    }

    if (el.dataset.bullet !== undefined) {
      e.preventDefault();
      const bIdx = Number(el.dataset.bullet);
      const idx = Number(el.dataset.idx);
      if (el.dataset.arr !== undefined) {
        const arrKey = el.dataset.arr;
        const lines = getLines(state[arrKey][idx].bullets);
        lines.splice(bIdx + 1, 0, '');
        state[arrKey][idx].bullets = lines.join('\n');
        saveState();
        renderEditor();
        renderPreview();
        focusPreviewElement(`[data-arr="${arrKey}"][data-idx="${idx}"][data-bullet="${bIdx + 1}"]`);
      } else if (el.dataset.customItem !== undefined) {
        const sIdx = Number(el.dataset.customItem);
        const lines = getLines(state.customSections[sIdx].entries[idx].bullets);
        lines.splice(bIdx + 1, 0, '');
        state.customSections[sIdx].entries[idx].bullets = lines.join('\n');
        saveState();
        renderEditor();
        renderPreview();
        focusPreviewElement(`[data-custom-item="${sIdx}"][data-idx="${idx}"][data-bullet="${bIdx + 1}"]`);
      }
      return;
    }

    if (el.dataset.multiline !== 'true') {
      e.preventDefault();
      el.blur();
    }
  }

  if (e.key === 'Backspace' && el.innerText.trim() === '') {
    if (el.dataset.list !== undefined) {
      const key = el.dataset.list;
      const idx = Number(el.dataset.idx);
      e.preventDefault();
      state[key].splice(idx, 1);
      saveState();
      renderEditor();
      renderPreview();
      if (idx > 0) focusPreviewElement(`[data-list="${key}"][data-idx="${idx - 1}"]`);
    } else if (el.dataset.customList !== undefined) {
      const sIdx = Number(el.dataset.customList);
      const idx = Number(el.dataset.idx);
      e.preventDefault();
      state.customSections[sIdx].items.splice(idx, 1);
      saveState();
      renderEditor();
      renderPreview();
      if (idx > 0) focusPreviewElement(`[data-custom-list="${sIdx}"][data-idx="${idx - 1}"]`);
    } else if (el.dataset.bullet !== undefined) {
      const bIdx = Number(el.dataset.bullet);
      const idx = Number(el.dataset.idx);
      e.preventDefault();
      if (el.dataset.arr !== undefined) {
        const arrKey = el.dataset.arr;
        const lines = getLines(state[arrKey][idx].bullets);
        lines.splice(bIdx, 1);
        state[arrKey][idx].bullets = lines.join('\n');
        saveState();
        renderEditor();
        renderPreview();
        if (bIdx > 0) focusPreviewElement(`[data-arr="${arrKey}"][data-idx="${idx}"][data-bullet="${bIdx - 1}"]`);
      } else if (el.dataset.customItem !== undefined) {
        const sIdx = Number(el.dataset.customItem);
        const lines = getLines(state.customSections[sIdx].entries[idx].bullets);
        lines.splice(bIdx, 1);
        state.customSections[sIdx].entries[idx].bullets = lines.join('\n');
        saveState();
        renderEditor();
        renderPreview();
        if (bIdx > 0) focusPreviewElement(`[data-custom-item="${sIdx}"][data-idx="${idx}"][data-bullet="${bIdx - 1}"]`);
      }
    }
  }
});

/* =========================================================
   RENDER LEFT EDITOR PANEL
   ========================================================= */
function createAccordion(id, title, bodyHtml, badgeText = '', visKey = null) {
  const isCollapsed = collapsedSections.has(id);
  const visChecked = visKey ? !isHidden(visKey) : true;
  const visToggleHtml = visKey
    ? `<label class="section-vis-toggle" onclick="event.stopPropagation()" title="Show or hide this section on CV">
         <input type="checkbox" ${visChecked ? 'checked' : ''} onchange="toggleSectionVisibility('${visKey}', this.checked)" />
         Show
       </label>`
    : '';
  const badgeHtml = badgeText ? `<span class="section-badge">${escapeHtml(badgeText)}</span>` : '';

  return `
    <div class="accordion ${isCollapsed ? 'collapsed' : ''}" data-section="${id}">
      <button type="button" class="accordion-header" onclick="toggleAccordion('${id}')">
        <span class="accordion-header-left">
          <span>${escapeHtml(title)}</span>
          ${badgeHtml}
        </span>
        <span class="accordion-header-right">
          ${visToggleHtml}
          <span>${isCollapsed ? '+' : '−'}</span>
        </span>
      </button>
      <div class="accordion-body">${bodyHtml}</div>
    </div>
  `;
}

window.toggleAccordion = function (id) {
  if (collapsedSections.has(id)) collapsedSections.delete(id);
  else collapsedSections.add(id);
  renderEditor();
};

window.toggleSectionVisibility = function (key, visible) {
  state.hiddenSections[key] = !visible;
  saveState();
  renderPreview();
};

window.toggleBulkMode = function (key) {
  if (bulkEditKeys.has(key)) bulkEditKeys.delete(key);
  else bulkEditKeys.add(key);
  renderEditor();
};

function renderListEditorBody(key, singularLabel) {
  const items = state[key];
  const isBulk = bulkEditKeys.has(key);

  if (isBulk) {
    return `
      <div class="field">
        <label>${singularLabel} (one per line)</label>
        <textarea rows="6" data-editor-sync="${key}.bulk" oninput="updateStringListBulk('${key}', this.value)">${escapeHtml(items.join('\n'))}</textarea>
      </div>
      <div class="list-editor-footer">
        <button type="button" class="btn btn-ghost btn-sm" onclick="toggleBulkMode('${key}')">Switch to Row Editor</button>
      </div>
    `;
  }

  return `
    ${items.map((item, idx) => `
      <div class="list-item-row">
        <textarea rows="2" data-editor-sync="${key}.${idx}" oninput="updateListItem('${key}', ${idx}, this.value)" placeholder="Enter ${singularLabel.toLowerCase()}...">${escapeHtml(item)}</textarea>
        <div class="list-item-btns">
          <button type="button" class="btn-icon" onclick="moveListItem('${key}', ${idx}, -1)" title="Move up" ${idx === 0 ? 'disabled' : ''}>&uarr;</button>
          <button type="button" class="btn-icon" onclick="moveListItem('${key}', ${idx}, 1)" title="Move down" ${idx === items.length - 1 ? 'disabled' : ''}>&darr;</button>
          <button type="button" class="btn-icon btn-danger" onclick="removeListItem('${key}', ${idx})" title="Remove">&times;</button>
        </div>
      </div>
    `).join('')}
    <div class="list-editor-footer">
      <button type="button" class="btn btn-ghost btn-sm" onclick="addListItem('${key}', false)">+ Add ${singularLabel}</button>
      <button type="button" class="btn-link" onclick="toggleBulkMode('${key}')">Bulk paste lines</button>
    </div>
  `;
}

function renderEditor() {
  const form = document.getElementById('editorForm');
  const p = state.personal;

  const personalBody = `
    <div class="field">
      <label>Full Name</label>
      <input type="text" data-editor-sync="personal.name" value="${escapeHtml(p.name)}" oninput="updatePersonal('name', this.value)" placeholder="e.g. ALEX MORGAN" />
    </div>
    <div class="field">
      <label>Headline / Tagline (Optional)</label>
      <input type="text" data-editor-sync="personal.headline" value="${escapeHtml(p.headline)}" oninput="updatePersonal('headline', this.value)" placeholder="e.g. B.Sc. Biotechnology | Data Science" />
    </div>
    <div class="field">
      <label>Profile Photo</label>
      <div class="photo-upload-row">
        ${p.photo ? `<img class="photo-thumb" src="${escapeHtml(p.photo)}" alt="Photo" />` : `<div class="photo-thumb">No photo</div>`}
        <label class="btn btn-ghost btn-sm">
          ${p.photo ? 'Change Photo' : 'Upload Photo'}
          <input type="file" accept="image/*" hidden onchange="handlePhotoUpload(event)" />
        </label>
        ${p.photo ? `<button type="button" class="btn btn-danger btn-sm" onclick="removePhoto()">Remove</button>` : ''}
      </div>
    </div>
    <div class="field">
      <label>Address</label>
      <textarea data-editor-sync="personal.address" oninput="updatePersonal('address', this.value)" placeholder="Street, City, PIN">${escapeHtml(p.address)}</textarea>
    </div>
    <div class="field-row">
      <div class="field">
        <label>Phone</label>
        <input type="text" data-editor-sync="personal.phone" value="${escapeHtml(p.phone)}" oninput="updatePersonal('phone', this.value)" />
      </div>
      <div class="field">
        <label>Email</label>
        <input type="email" data-editor-sync="personal.email" value="${escapeHtml(p.email)}" oninput="updatePersonal('email', this.value)" />
      </div>
    </div>
    <div class="field">
      <label>LinkedIn / Portfolio / Website (Optional)</label>
      <input type="text" data-editor-sync="personal.website" value="${escapeHtml(p.website)}" oninput="updatePersonal('website', this.value)" placeholder="linkedin.com/in/..." />
    </div>
  `;

  const objectiveBody = `
    <div class="field">
      <label>Career Objective / Summary</label>
      <textarea rows="4" data-editor-sync="objective" oninput="updateRoot('objective', this.value)">${escapeHtml(state.objective)}</textarea>
    </div>
  `;

  const expBody = `
    ${state.experience.map((item, idx) => `
      <div class="item-card">
        <div class="item-card-header">
          <span>Experience #${idx + 1}</span>
          <div class="item-card-actions">
            <button type="button" class="btn-icon" onclick="moveArrayItem('experience', ${idx}, -1)" ${idx === 0 ? 'disabled' : ''}>&uarr;</button>
            <button type="button" class="btn-icon" onclick="moveArrayItem('experience', ${idx}, 1)" ${idx === state.experience.length - 1 ? 'disabled' : ''}>&darr;</button>
            <button type="button" class="btn btn-danger btn-sm" onclick="removeItem('experience', ${idx})">Remove</button>
          </div>
        </div>
        <div class="field">
          <label>Organization / Company</label>
          <input type="text" data-editor-sync="experience.${idx}.title" value="${escapeHtml(item.title)}" oninput="updateArrayItem('experience', ${idx}, 'title', this.value)" />
        </div>
        <div class="field-row">
          <div class="field">
            <label>Role / Subtitle</label>
            <input type="text" data-editor-sync="experience.${idx}.subtitle" value="${escapeHtml(item.subtitle)}" oninput="updateArrayItem('experience', ${idx}, 'subtitle', this.value)" />
          </div>
          <div class="field">
            <label>Date Range</label>
            <input type="text" data-editor-sync="experience.${idx}.date" value="${escapeHtml(item.date)}" oninput="updateArrayItem('experience', ${idx}, 'date', this.value)" placeholder="Apr 2024 - May 2024" />
          </div>
        </div>
        <div class="field">
          <label>Department / Location (Optional)</label>
          <input type="text" data-editor-sync="experience.${idx}.meta" value="${escapeHtml(item.meta)}" oninput="updateArrayItem('experience', ${idx}, 'meta', this.value)" />
        </div>
        <div class="field">
          <label>Bullet Points (one per line)</label>
          <textarea rows="3" data-editor-sync="experience.${idx}.bullets" oninput="updateArrayItem('experience', ${idx}, 'bullets', this.value)">${escapeHtml(item.bullets)}</textarea>
        </div>
      </div>
    `).join('')}
    <button type="button" class="btn btn-ghost btn-sm" onclick="addExperience(false)">+ Add Experience</button>
  `;

  const eduBody = `
    ${state.education.map((item, idx) => `
      <div class="item-card">
        <div class="item-card-header">
          <span>Education #${idx + 1}</span>
          <div class="item-card-actions">
            <button type="button" class="btn-icon" onclick="moveArrayItem('education', ${idx}, -1)" ${idx === 0 ? 'disabled' : ''}>&uarr;</button>
            <button type="button" class="btn-icon" onclick="moveArrayItem('education', ${idx}, 1)" ${idx === state.education.length - 1 ? 'disabled' : ''}>&darr;</button>
            <button type="button" class="btn btn-danger btn-sm" onclick="removeItem('education', ${idx})">Remove</button>
          </div>
        </div>
        <div class="field">
          <label>Institution / School</label>
          <input type="text" data-editor-sync="education.${idx}.title" value="${escapeHtml(item.title)}" oninput="updateArrayItem('education', ${idx}, 'title', this.value)" />
        </div>
        <div class="field-row">
          <div class="field">
            <label>Degree / Certificate</label>
            <input type="text" data-editor-sync="education.${idx}.subtitle" value="${escapeHtml(item.subtitle)}" oninput="updateArrayItem('education', ${idx}, 'subtitle', this.value)" />
          </div>
          <div class="field">
            <label>Year / Range</label>
            <input type="text" data-editor-sync="education.${idx}.date" value="${escapeHtml(item.date)}" oninput="updateArrayItem('education', ${idx}, 'date', this.value)" />
          </div>
        </div>
        <div class="field">
          <label>Grade / Percentage / CGPA</label>
          <input type="text" data-editor-sync="education.${idx}.grade" value="${escapeHtml(item.grade)}" oninput="updateArrayItem('education', ${idx}, 'grade', this.value)" />
        </div>
      </div>
    `).join('')}
    <button type="button" class="btn btn-ghost btn-sm" onclick="addEducation(false)">+ Add Education</button>
  `;

  const projBody = `
    ${state.projects.map((item, idx) => `
      <div class="item-card">
        <div class="item-card-header">
          <span>Project #${idx + 1}</span>
          <div class="item-card-actions">
            <button type="button" class="btn-icon" onclick="moveArrayItem('projects', ${idx}, -1)" ${idx === 0 ? 'disabled' : ''}>&uarr;</button>
            <button type="button" class="btn-icon" onclick="moveArrayItem('projects', ${idx}, 1)" ${idx === state.projects.length - 1 ? 'disabled' : ''}>&darr;</button>
            <button type="button" class="btn btn-danger btn-sm" onclick="removeItem('projects', ${idx})">Remove</button>
          </div>
        </div>
        <div class="field">
          <label>Project Title</label>
          <input type="text" data-editor-sync="projects.${idx}.title" value="${escapeHtml(item.title)}" oninput="updateArrayItem('projects', ${idx}, 'title', this.value)" />
        </div>
        <div class="field">
          <label>Short Description</label>
          <textarea rows="2" data-editor-sync="projects.${idx}.description" oninput="updateArrayItem('projects', ${idx}, 'description', this.value)">${escapeHtml(item.description)}</textarea>
        </div>
        <div class="field">
          <label>Bullet Points (one per line)</label>
          <textarea rows="3" data-editor-sync="projects.${idx}.bullets" oninput="updateArrayItem('projects', ${idx}, 'bullets', this.value)">${escapeHtml(item.bullets)}</textarea>
        </div>
      </div>
    `).join('')}
    <button type="button" class="btn btn-ghost btn-sm" onclick="addProject(false)">+ Add Project</button>
  `;

  const additionalBody = `
    <div class="field">
      <label>Additional Information</label>
      <textarea rows="4" data-editor-sync="additional" oninput="updateRoot('additional', this.value)">${escapeHtml(state.additional)}</textarea>
    </div>
  `;

  const customAccordions = state.customSections.map((sec, sIdx) => {
    const secKey = `custom_${sec.id}`;
    let innerBody = `
      <div class="field-row">
        <div class="field">
          <label>Section Title</label>
          <input type="text" data-editor-sync="custom.${sIdx}.title" value="${escapeHtml(sec.title)}" oninput="updateCustomProp(${sIdx}, 'title', this.value)" />
        </div>
        <div class="field">
          <label>Placement</label>
          <select onchange="updateCustomProp(${sIdx}, 'column', this.value)">
            <option value="main" ${sec.column === 'main' ? 'selected' : ''}>Right Main Column</option>
            <option value="sidebar" ${sec.column === 'sidebar' ? 'selected' : ''}>Left Sidebar</option>
          </select>
        </div>
      </div>
    `;

    if (sec.type === 'text') {
      innerBody += `
        <div class="field">
          <label>Content</label>
          <textarea rows="4" data-editor-sync="custom.${sIdx}.text" oninput="updateCustomProp(${sIdx}, 'text', this.value)">${escapeHtml(sec.text || '')}</textarea>
        </div>
      `;
    } else if (sec.type === 'list') {
      innerBody += `
        ${(sec.items || []).map((item, idx) => `
          <div class="list-item-row">
            <textarea rows="2" data-editor-sync="custom.${sIdx}.items.${idx}" oninput="updateCustomListItem(${sIdx}, ${idx}, this.value)">${escapeHtml(item)}</textarea>
            <div class="list-item-btns">
              <button type="button" class="btn-icon btn-danger" onclick="removeCustomListItem(${sIdx}, ${idx})" title="Remove">&times;</button>
            </div>
          </div>
        `).join('')}
        <button type="button" class="btn btn-ghost btn-sm" onclick="addCustomListItem(${sIdx}, false)">+ Add Item</button>
      `;
    } else {
      innerBody += `
        ${(sec.entries || []).map((entry, idx) => `
          <div class="item-card">
            <div class="item-card-header">
              <span>Entry #${idx + 1}</span>
              <button type="button" class="btn btn-danger btn-sm" onclick="removeCustomTimelineEntry(${sIdx}, ${idx})">Remove</button>
            </div>
            <div class="field-row">
              <div class="field">
                <label>Title</label>
                <input type="text" data-editor-sync="custom.${sIdx}.entries.${idx}.title" value="${escapeHtml(entry.title)}" oninput="updateCustomTimelineField(${sIdx}, ${idx}, 'title', this.value)" />
              </div>
              <div class="field">
                <label>Date</label>
                <input type="text" data-editor-sync="custom.${sIdx}.entries.${idx}.date" value="${escapeHtml(entry.date)}" oninput="updateCustomTimelineField(${sIdx}, ${idx}, 'date', this.value)" />
              </div>
            </div>
            <div class="field">
              <label>Subtitle</label>
              <input type="text" data-editor-sync="custom.${sIdx}.entries.${idx}.subtitle" value="${escapeHtml(entry.subtitle)}" oninput="updateCustomTimelineField(${sIdx}, ${idx}, 'subtitle', this.value)" />
            </div>
            <div class="field">
              <label>Description</label>
              <textarea rows="2" data-editor-sync="custom.${sIdx}.entries.${idx}.description" oninput="updateCustomTimelineField(${sIdx}, ${idx}, 'description', this.value)">${escapeHtml(entry.description)}</textarea>
            </div>
            <div class="field">
              <label>Bullets (one per line)</label>
              <textarea rows="2" data-editor-sync="custom.${sIdx}.entries.${idx}.bullets" oninput="updateCustomTimelineField(${sIdx}, ${idx}, 'bullets', this.value)">${escapeHtml(entry.bullets)}</textarea>
            </div>
          </div>
        `).join('')}
        <button type="button" class="btn btn-ghost btn-sm" onclick="addCustomTimelineEntry(${sIdx}, false)">+ Add Entry</button>
      `;
    }

    innerBody += `
      <div style="display:flex; justify-content:flex-end; margin-top:4px;">
        <button type="button" class="btn btn-danger btn-sm" onclick="deleteCustomSection(${sIdx})">Delete Section</button>
      </div>
    `;

    const count = sec.type === 'list' ? `${(sec.items || []).length}` : sec.type === 'timeline' ? `${(sec.entries || []).length}` : '';
    return createAccordion(secKey, `${12 + sIdx}. ${sec.title || 'Custom Section'}`, innerBody, count, secKey);
  }).join('');

  form.innerHTML = [
    createAccordion('personal', '1. Personal Info & Photo', personalBody),
    createAccordion('objective', '2. Objective', objectiveBody, '', 'objective'),
    createAccordion('skills', '3. Skills', renderListEditorBody('skills', 'Skill'), `${state.skills.length}`, 'skills'),
    createAccordion('experience', '4. Experience', expBody, `${state.experience.length}`, 'experience'),
    createAccordion('education', '5. Education', eduBody, `${state.education.length}`, 'education'),
    createAccordion('projects', '6. Projects', projBody, `${state.projects.length}`, 'projects'),
    createAccordion('achievements', '7. Achievements & Awards', renderListEditorBody('achievements', 'Achievement'), `${state.achievements.length}`, 'achievements'),
    createAccordion('activities', '8. Activities', renderListEditorBody('activities', 'Activity'), `${state.activities.length}`, 'activities'),
    createAccordion('interests', '9. Interests', renderListEditorBody('interests', 'Interest'), `${state.interests.length}`, 'interests'),
    createAccordion('languages', '10. Languages', renderListEditorBody('languages', 'Language'), `${state.languages.length}`, 'languages'),
    createAccordion('additional', '11. Additional Information', additionalBody, '', 'additional'),
    customAccordions,
    `<div class="add-section-card">
       <button type="button" class="btn btn-primary btn-sm" onclick="openCustomSectionModal()">+ Add New Section (Certifications, Volunteering, etc.)</button>
     </div>`
  ].join('');
}

/* =========================================================
   STATE MUTATORS
   ========================================================= */
window.updatePersonal = function (key, val) {
  state.personal[key] = val;
  saveState();
  renderPreview();
};

window.updateRoot = function (key, val) {
  state[key] = val;
  saveState();
  renderPreview();
};

window.updateStringListBulk = function (key, val) {
  state[key] = val.split('\n');
  saveState();
  renderPreview();
};

window.updateListItem = function (key, idx, val) {
  state[key][idx] = val;
  saveState();
  renderPreview();
};

window.addListItem = function (key, focusPreview = false) {
  state.hiddenSections[key] = false;
  state[key].push('');
  const newIdx = state[key].length - 1;
  collapsedSections.delete(key);
  saveState();
  renderEditor();
  renderPreview();
  if (focusPreview) {
    focusPreviewElement(`[data-list="${key}"][data-idx="${newIdx}"]`);
  }
};

window.removeListItem = function (key, idx) {
  state[key].splice(idx, 1);
  saveState();
  renderEditor();
  renderPreview();
};

window.moveListItem = function (key, idx, delta) {
  const target = idx + delta;
  if (target < 0 || target >= state[key].length) return;
  const tmp = state[key][idx];
  state[key][idx] = state[key][target];
  state[key][target] = tmp;
  saveState();
  renderEditor();
  renderPreview();
};

window.updateArrayItem = function (arrKey, idx, field, val) {
  state[arrKey][idx][field] = val;
  saveState();
  renderPreview();
};

window.removeItem = function (arrKey, idx) {
  state[arrKey].splice(idx, 1);
  saveState();
  renderEditor();
  renderPreview();
};

window.moveArrayItem = function (arrKey, idx, delta) {
  const target = idx + delta;
  if (target < 0 || target >= state[arrKey].length) return;
  const tmp = state[arrKey][idx];
  state[arrKey][idx] = state[arrKey][target];
  state[arrKey][target] = tmp;
  saveState();
  renderEditor();
  renderPreview();
};

window.addExperience = function (focusPreview = false) {
  state.hiddenSections.experience = false;
  state.experience.push({ title: '', subtitle: '', date: '', meta: '', bullets: '' });
  const newIdx = state.experience.length - 1;
  collapsedSections.delete('experience');
  saveState();
  renderEditor();
  renderPreview();
  if (focusPreview) focusPreviewElement(`[data-arr="experience"][data-idx="${newIdx}"][data-field="title"]`);
};

window.addEducation = function (focusPreview = false) {
  state.hiddenSections.education = false;
  state.education.push({ title: '', subtitle: '', date: '', grade: '' });
  const newIdx = state.education.length - 1;
  collapsedSections.delete('education');
  saveState();
  renderEditor();
  renderPreview();
  if (focusPreview) focusPreviewElement(`[data-arr="education"][data-idx="${newIdx}"][data-field="title"]`);
};

window.addProject = function (focusPreview = false) {
  state.hiddenSections.projects = false;
  state.projects.push({ title: '', description: '', bullets: '' });
  const newIdx = state.projects.length - 1;
  collapsedSections.delete('projects');
  saveState();
  renderEditor();
  renderPreview();
  if (focusPreview) focusPreviewElement(`[data-arr="projects"][data-idx="${newIdx}"][data-field="title"]`);
};

window.addBulletToItem = function (arrKey, idx) {
  const lines = getLines(state[arrKey][idx].bullets);
  lines.push('New point');
  const bIdx = lines.length - 1;
  state[arrKey][idx].bullets = lines.join('\n');
  saveState();
  renderEditor();
  renderPreview();
  focusPreviewElement(`[data-arr="${arrKey}"][data-idx="${idx}"][data-bullet="${bIdx}"]`, true);
};

/* Custom Sections */
window.openCustomSectionModal = function () {
  document.getElementById('newSectionTitle').value = '';
  document.getElementById('customSectionModal').hidden = false;
  document.getElementById('newSectionTitle').focus();
};

function closeCustomSectionModal() {
  document.getElementById('customSectionModal').hidden = true;
}

window.updateCustomProp = function (sIdx, prop, val) {
  state.customSections[sIdx][prop] = val;
  saveState();
  renderPreview();
};

window.deleteCustomSection = function (sIdx) {
  if (!confirm(`Delete section "${state.customSections[sIdx].title}"?`)) return;
  state.customSections.splice(sIdx, 1);
  saveState();
  renderEditor();
  renderPreview();
};

window.addCustomListItem = function (sIdx, focusPreview = false) {
  state.customSections[sIdx].items.push('');
  const newIdx = state.customSections[sIdx].items.length - 1;
  saveState();
  renderEditor();
  renderPreview();
  if (focusPreview) focusPreviewElement(`[data-custom-list="${sIdx}"][data-idx="${newIdx}"]`);
};

window.updateCustomListItem = function (sIdx, idx, val) {
  state.customSections[sIdx].items[idx] = val;
  saveState();
  renderPreview();
};

window.removeCustomListItem = function (sIdx, idx) {
  state.customSections[sIdx].items.splice(idx, 1);
  saveState();
  renderEditor();
  renderPreview();
};

window.addCustomTimelineEntry = function (sIdx, focusPreview = false) {
  state.customSections[sIdx].entries.push({ title: '', subtitle: '', date: '', description: '', bullets: '' });
  const newIdx = state.customSections[sIdx].entries.length - 1;
  saveState();
  renderEditor();
  renderPreview();
  if (focusPreview) focusPreviewElement(`[data-custom-item="${sIdx}"][data-idx="${newIdx}"][data-field="title"]`);
};

window.updateCustomTimelineField = function (sIdx, idx, field, val) {
  state.customSections[sIdx].entries[idx][field] = val;
  saveState();
  renderPreview();
};

window.removeCustomTimelineEntry = function (sIdx, idx) {
  state.customSections[sIdx].entries.splice(idx, 1);
  saveState();
  renderEditor();
  renderPreview();
};

window.addBulletToCustom = function (sIdx, idx) {
  const lines = getLines(state.customSections[sIdx].entries[idx].bullets);
  lines.push('New point');
  const bIdx = lines.length - 1;
  state.customSections[sIdx].entries[idx].bullets = lines.join('\n');
  saveState();
  renderEditor();
  renderPreview();
  focusPreviewElement(`[data-custom-item="${sIdx}"][data-idx="${idx}"][data-bullet="${bIdx}"]`, true);
};

/* Photo Handlers */
function readAndStorePhoto(file) {
  if (!file) return;
  const reader = new FileReader();
  reader.onload = function (ev) {
    state.personal.photo = ev.target.result;
    state.personal.photoRemoved = false;
    saveState();
    renderEditor();
    renderPreview();
  };
  reader.readAsDataURL(file);
}

window.handlePhotoUpload = function (e) {
  readAndStorePhoto(e.target.files[0]);
};

window.removePhoto = function () {
  state.personal.photo = '';
  state.personal.photoRemoved = true;
  saveState();
  renderEditor();
  renderPreview();
};

window.triggerQuickPhoto = function () {
  const inp = document.getElementById('quickPhotoInput');
  inp.value = '';
  inp.click();
};

document.getElementById('quickPhotoInput').addEventListener('change', (e) => {
  readAndStorePhoto(e.target.files[0]);
});

/* Modal Events */
document.getElementById('btnAddSectionTop').addEventListener('click', openCustomSectionModal);
document.getElementById('btnCloseModal').addEventListener('click', closeCustomSectionModal);
document.getElementById('btnCancelModal').addEventListener('click', closeCustomSectionModal);
document.getElementById('customSectionModal').addEventListener('click', (e) => {
  if (e.target.id === 'customSectionModal') closeCustomSectionModal();
});

document.getElementById('customSectionForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const title = document.getElementById('newSectionTitle').value.trim();
  if (!title) return;
  const column = document.getElementById('newSectionColumn').value;
  const type = document.getElementById('newSectionType').value;
  const icon = document.getElementById('newSectionIcon').value;

  const id = Date.now().toString(36);
  const section = { id, title, column, type, icon };
  if (type === 'text') section.text = '';
  else if (type === 'list') section.items = [''];
  else section.entries = [{ title: '', subtitle: '', date: '', description: '', bullets: '' }];

  state.customSections.push(section);
  collapsedSections.delete(`custom_${id}`);
  saveState();
  closeCustomSectionModal();
  renderEditor();
  renderPreview();
});

/* Topbar, Mode, View, Zoom Controls */
document.querySelectorAll('.mode-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.mode-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    state.mode = btn.dataset.mode;
    saveState();
    renderPreview();
  });
});

document.querySelectorAll('.view-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.view-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const ws = document.getElementById('workspace');
    ws.classList.remove('view-split', 'view-editor', 'view-preview');
    ws.classList.add(`view-${btn.dataset.view}`);
  });
});

document.getElementById('btnExpandAll').addEventListener('click', () => {
  collapsedSections.clear();
  renderEditor();
});

document.getElementById('btnCollapseAll').addEventListener('click', () => {
  ['personal', 'objective', 'skills', 'experience', 'education', 'projects',
    'achievements', 'activities', 'interests', 'languages', 'additional'].forEach(k => collapsedSections.add(k));
  state.customSections.forEach(s => collapsedSections.add(`custom_${s.id}`));
  renderEditor();
});

document.getElementById('btnLoadSample').addEventListener('click', () => {
  state = getSampleData();
  saveState();
  renderEditor();
  renderPreview();
});

document.getElementById('btnClear').addEventListener('click', () => {
  if (confirm('Clear all fields?')) {
    state = getEmptyData();
    collapsedSections.clear();
    saveState();
    renderEditor();
    renderPreview();
  }
});

document.getElementById('btnExportJson').addEventListener('click', () => {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `${(state.personal.name || 'cv-resume').toLowerCase().replace(/\s+/g, '-')}.json`;
  a.click();
});

document.getElementById('inputImportJson').addEventListener('change', (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (ev) => {
    try {
      state = normalizeState(JSON.parse(ev.target.result));
      saveState();
      renderEditor();
      renderPreview();
    } catch {
      alert('Invalid JSON file.');
    }
  };
  reader.readAsText(file);
});

document.getElementById('btnPrint').addEventListener('click', () => {
  window.print();
});

function applyZoom() {
  const wrap = document.getElementById('cvSheetWrap');
  wrap.style.transform = `scale(${zoomLevel / 100})`;
  document.getElementById('zoomLabel').textContent = `${zoomLevel}%`;
}

document.getElementById('btnZoomIn').addEventListener('click', () => {
  zoomLevel = Math.min(130, zoomLevel + 10);
  applyZoom();
});

document.getElementById('btnZoomOut').addEventListener('click', () => {
  zoomLevel = Math.max(50, zoomLevel - 10);
  applyZoom();
});

document.getElementById('btnZoomFit').addEventListener('click', () => {
  const vp = document.getElementById('previewViewport');
  const sheet = document.getElementById('cvPreview');
  const avail = vp.clientWidth - 40;
  const sheetW = sheet.offsetWidth || 794;
  zoomLevel = Math.max(50, Math.min(120, Math.floor((avail / sheetW) * 100)));
  applyZoom();
});

// Initialize
document.querySelectorAll('.mode-btn').forEach(b => {
  b.classList.toggle('active', b.dataset.mode === state.mode);
});
renderEditor();
renderPreview();
