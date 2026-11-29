    /* ===============================================================
       featured: true makes a highlighted pink button.
       =============================================================== */
    const SITE = {
      name: "Barbelllina",
      username: "@Barbelllina",
      bio: "Welcome to my official page. Find all my socials and favorite places below ♡",
      initials: "BL",
      profileImage: "images/Profile.png", 
      sectionTitle: "More of me ♡",
      links: [
        { label: "My Links", hint: "See more of me here ♡", icon: "heart", url: "https://bouncy.ai/barbellinaaa", featured: true },
        { label: "Instagram", hint: "Photos & updates", icon: "instagram", url: "https://www.instagram.com/barbelllinaa/" },
        { label: "TikTok", hint: "Short videos", icon: "tiktok", url: "https://www.tiktok.com/@barbellinaa?lang=en" },
        { label: "Snapchat", hint: "Come say hi", icon: "snapchat", url: "https://snapchat.com/@barbellina" },
        { label: "YouTube", hint: "Watch my videos", icon: "youtube", url: "https://www.youtube.com/@Barbellinaa" },
        { label: "Facebook", hint: "Follow along", icon: "facebook", url: "https://www.facebook.com/people/Barbell-Lina/61596892732582/" },
        { label: "Twitter", hint: "Follow me on X 🖤", icon: "twitter", url: "https://x.com/barbellinaa?lang=en" },
      ]
    };

    // Small inline icon collection: no third-party scripts or icon libraries.
    const icons = {
      heart: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z"/>',
      instagram: '<rect x="2.5" y="2.5" width="19" height="19" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.7" cy="6.5" r="1" fill="currentColor" stroke="none"/>',
      tiktok: '<path d="M14 3v11a4.5 4.5 0 1 1-4.5-4.5M14 3c1 3.6 3.1 5.6 7 5.7"/>',
      snapchat: '<path d="M12 3c-4 0-6 3-6 6v3c0 1.5-1 2-3 2.5 1 1.3 2.4 2 4.3 2.2l.7 2.2c2-1 2.8-.7 4-.7s2 0 4 .7l.7-2.2c1.9-.2 3.3-.9 4.3-2.2-2-.5-3-1-3-2.5V9c0-3-2-6-6-6Z"/>',
      youtube: '<rect x="2" y="5" width="20" height="14" rx="4"/><path d="m10 9 5 3-5 3Z"/>',
      facebook: '<path d="M15 21v-8h3l.5-4H15V7.5c0-1.2.4-2 2-2h2V2h-3c-3.5 0-5 2-5 5v2H8v4h3v8"/>',
      link: '<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>',
      twitter: '<path d="M18.9 2H22l-6.8 7.8L23.2 22h-6.3l-5-7.6L5.2 22H2l7.3-8.5L1.6 2H8l4.5 6.9L18.9 2Z"/>',
    };
    const iconSvg = name => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name] || icons.link}</svg>`;
    document.title = `${SITE.name} — Official Links`;
    document.getElementById('displayName').textContent = SITE.name;
    document.getElementById('footerName').textContent = SITE.name;
    document.getElementById('username').textContent = SITE.username;
    document.getElementById('bio').textContent = SITE.bio;
    document.getElementById('sectionTitle').textContent = SITE.sectionTitle;
    document.getElementById('year').textContent = new Date().getFullYear();
    const avatar = document.getElementById('avatarContainer');
    if (SITE.profileImage.trim()) {
      const img = document.createElement('img');
      img.className = 'avatar'; img.src = SITE.profileImage; img.alt = `${SITE.name} profile picture`;
      img.onerror = () => { avatar.innerHTML = ''; const fallback = document.createElement('div'); fallback.className='avatar-fallback'; fallback.textContent=SITE.initials; avatar.appendChild(fallback); };
      avatar.replaceChildren(img);
    } else { avatar.firstElementChild.textContent = SITE.initials; }

    function isInstagramBrowser() {
    return /Instagram|FBAN|FBAV/i.test(navigator.userAgent);
    }

    function openBouncy(url) {
    if (isInstagramBrowser()) {
        alert("Please open this page in Safari or Chrome to continue!" + 
        "Tap the ••• menu and select 'Open in external browser'."
        );
        return;
    }

    window.location.assign(url);
    }

    const nav = document.getElementById('links');
    SITE.links.forEach(item => {
      if (!/^https?:\/\//i.test(item.url)) return; // only accept web URLs
      const a = document.createElement('a');
      a.className = `link${item.featured ? ' featured' : ''}`;
      if (item.featured) {
    a.href = '#';

    a.addEventListener('click', function(event) {
        event.preventDefault();
        openBouncy(item.url);
      });
    } else {
    a.href = item.url;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    }
      const icon = document.createElement('span'); icon.className = 'link-icon'; icon.innerHTML = iconSvg(item.icon);
      const label = document.createElement('span'); label.className = 'link-label'; label.textContent = item.label;
      if (item.hint) { const hint = document.createElement('span'); hint.className = 'link-hint'; hint.textContent = item.hint; label.appendChild(hint); }
      const arrow = document.createElement('span'); arrow.className = 'arrow'; arrow.textContent = '↗'; arrow.setAttribute('aria-hidden','true');
      a.append(icon,label,arrow); nav.appendChild(a);
    });
    document.querySelectorAll('[data-dialog]').forEach(link => {
      link.addEventListener('click', e => { e.preventDefault(); document.getElementById(link.dataset.dialog).showModal(); });
    });
    document.querySelectorAll('dialog .close').forEach(button => button.addEventListener('click', () => button.closest('dialog').close()));
    document.querySelectorAll('dialog').forEach(dialog => dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); }));