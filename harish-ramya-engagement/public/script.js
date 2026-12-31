/* =====================================================================
   S. Harish & R. Ramya — Engagement Invitation Interactions
   ===================================================================== */

(() => {
  'use strict';

  const IS_TAMIL = document.documentElement.lang === 'ta';
  const EVENT_START_IST = '2027-02-08T09:00:00+05:30';
  const VENUE_ADDRESS = IS_TAMIL
    ? 'AVR திருமண மண்டபம், எண். 77, டாக்டர் சுப்பராயன் ரோடு (பேலஸ் தியேட்டர் எதிரில்), சேலம் டவுன், தமிழ்நாடு - 636 001'
    : 'AVR Thirumana Mandapam, No. 77, Dr. Subbarayan Road (Opposite Palace Theatre), Salem Town, Salem, Tamil Nadu - 636 001';

  const I18N = IS_TAMIL
    ? {
        playMusic: 'பின்னணி இசையை இயக்கு',
        pauseMusic: 'பின்னணி இசையை நிறுத்து',
        blessedHeading: 'இறையருளுடன்',
        todayMsg: 'இன்று மங்களகரமான நிச்சயதார்த்த நன்னாள்!',
        pastMsg: 'தங்கள் அன்பான வாழ்த்துக்களுக்கும் ஆசீர்வாதங்களுக்கும் மிக்க நன்றி.',
        icsDownloaded: 'நாட்காட்டி நினைவூட்டல் பதிவிறக்கப்பட்டது',
        addressCopied: 'முகவரி நகலெடுக்கப்பட்டது',
        linkCopied: 'பகிர அழைப்பிதழ் இணைப்பு நகலெடுக்கப்பட்டது',
        copyFallback: 'பகிர இந்தப் பக்கத்தின் இணைப்பை நகலெடுக்கவும்',
        icsSummary: 'S. ஹரீஷ் & K.R. ரம்யா — நிச்சயதார்த்தம்',
        icsDesc: 'ஸ்ரீ விநாயகர் பூஜை\\, நிச்சயதார்த்தம் மற்றும் சுபமுகூர்த்தப் பத்திரிக்கை வாசித்தல்.\\n\\nகாலை 8:00 - சிற்றுண்டி\\nகாலை 9:00 - 10:00 - ஸ்ரீ விநாயகர் பூஜை & நிச்சயதார்த்தம்\\nபகல் 1:00 - சுபமுகூர்த்தப் பத்திரிக்கை வாசித்தல்\\nமதியம் 1:30 - அறுசுவை விருந்து',
        shareTitle: 'S. ஹரீஷ் & K.R. ரம்யா — நிச்சயதார்த்த அழைப்பிதழ்',
        shareText: 'சிரஞ்சீவி. S. ஹரீஷ் (B.B.A.) & சௌபாக்யவதி. K.R. ரம்யா (B.E. CSE) ஆகியோரின் நிச்சயதார்த்த அழைப்பிதழ் · திங்கட்கிழமை, 08-02-2027 · AVR திருமண மண்டபம், சேலம்.',
      }
    : {
        playMusic: 'Play background music',
        pauseMusic: 'Pause background music',
        blessedHeading: 'With Divine Blessings',
        todayMsg: 'Today is the auspicious Engagement Day!',
        pastMsg: 'Thank you for your warm wishes and blessings.',
        icsDownloaded: 'Calendar invite downloaded',
        addressCopied: 'Venue address copied',
        linkCopied: 'Invitation link copied to share',
        copyFallback: 'Copy the page URL to share',
        icsSummary: 'S. Harish & K.R. Ramya — Engagement (Nichayathartham)',
        icsDesc: 'Sri Vinayagar Pooja\\, Engagement (Nichayathartham) & Subha Muhurtha Patrika Reading of Chi. S. Harish (B.B.A.) and Sow. K.R. Ramya (B.E. CSE).\\n\\n8:00 AM - Morning Tiffin\\n9:00 AM - 10:00 AM - Vinayagar Pooja & Engagement\\n1:00 PM - Subha Muhurtha Patrika Reading\\n1:30 PM - Traditional Feast',
        shareTitle: 'S. Harish & K.R. Ramya — Engagement Invitation',
        shareText: 'You are cordially invited to the Engagement (Nichayathartham) of Chi. S. Harish (B.B.A.) & Sow. K.R. Ramya (B.E. CSE) on Monday, February 8, 2027 at AVR Thirumana Mandapam, Salem.',
      };

  /* -------------------------------------------------------------------
     1. Envelope Opening Reveal & Progressive Scroll Reveals
     ------------------------------------------------------------------- */
  const overlay = document.getElementById('envelopeOverlay');
  const openSealBtn = document.getElementById('openInviteBtn');
  const openTextBtn = document.getElementById('openInviteTextBtn');
  const venueMapFrame = document.getElementById('venueMapFrame');
  const bgMusic = document.getElementById('bgMusic');
  const bgmToggle = document.getElementById('bgmToggle');
  let revealsInitialized = false;
  let mapLoaded = false;
  let userPausedMusic = false;
  let fadeTimer = null;

  const TARGET_VOLUME = 0.55;

  function setMusicUi(isPlaying) {
    if (!bgmToggle) return;
    bgmToggle.classList.toggle('is-playing', isPlaying);
    bgmToggle.setAttribute('aria-pressed', String(isPlaying));
    bgmToggle.setAttribute(
      'aria-label',
      isPlaying ? I18N.pauseMusic : I18N.playMusic
    );
  }

  function startBgMusic() {
    if (!bgMusic) return;
    if (bgmToggle) bgmToggle.hidden = false;
    if (fadeTimer) {
      window.clearInterval(fadeTimer);
      fadeTimer = null;
    }

    bgMusic.volume = 0.05;
    const playPromise = bgMusic.play();
    if (playPromise && typeof playPromise.then === 'function') {
      playPromise
        .then(() => {
          setMusicUi(true);
          let current = 0.05;
          fadeTimer = window.setInterval(() => {
            current = Math.min(TARGET_VOLUME, current + 0.05);
            bgMusic.volume = current;
            if (current >= TARGET_VOLUME) {
              window.clearInterval(fadeTimer);
              fadeTimer = null;
            }
          }, 90);
        })
        .catch(() => {
          // Autoplay blocked (e.g. ?open=1 without tap) — wait for toggle click
          setMusicUi(false);
        });
    }
  }

  function toggleBgMusic() {
    if (!bgMusic) return;
    if (bgMusic.paused) {
      userPausedMusic = false;
      startBgMusic();
    } else {
      userPausedMusic = true;
      if (fadeTimer) {
        window.clearInterval(fadeTimer);
        fadeTimer = null;
      }
      bgMusic.pause();
      setMusicUi(false);
    }
  }

  bgmToggle?.addEventListener('click', toggleBgMusic);

  // Politely pause when guest leaves the tab, resume when returning if not manually muted
  document.addEventListener('visibilitychange', () => {
    if (!bgMusic || !overlay?.classList.contains('is-opened')) return;
    if (document.hidden && !bgMusic.paused) {
      bgMusic.pause();
      setMusicUi(false);
    } else if (!document.hidden && !userPausedMusic && bgMusic.paused) {
      startBgMusic();
    }
  });

  function loadVenueMap() {
    if (mapLoaded || !venueMapFrame) return;
    const mapUrl = venueMapFrame.getAttribute('data-src');
    if (mapUrl) {
      venueMapFrame.setAttribute('src', mapUrl);
      mapLoaded = true;
    }
  }

  function initScrollReveals() {
    if (revealsInitialized) return;
    revealsInitialized = true;

    const nodes = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      nodes.forEach((n) => n.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: '0px 0px -36px 0px' }
    );

    nodes.forEach((node) => observer.observe(node));
  }

  function revealInvitation() {
    document.body.classList.remove('is-sealed');
    if (overlay) {
      overlay.classList.add('is-opened');
      overlay.setAttribute('aria-hidden', 'true');
    }
    initScrollReveals();
    loadVenueMap();
    startBgMusic();
    // Immediately reveal elements visible above the fold
    document.querySelectorAll('.hero .reveal').forEach((el, index) => {
      window.setTimeout(() => el.classList.add('is-visible'), index * 75);
    });
  }

  // Allow bypassing the sealed cover via ?open=1 (e.g. direct share link)
  const params = new URLSearchParams(window.location.search);
  if (params.get('open') === '1') {
    revealInvitation();
    document.querySelectorAll('.reveal').forEach((el) => el.classList.add('is-visible'));
  } else {
    openSealBtn?.addEventListener('click', revealInvitation);
    openTextBtn?.addEventListener('click', revealInvitation);
  }

  /* -------------------------------------------------------------------
     3. Live Countdown to 8 Feb 2027, 9:00 AM IST
     ------------------------------------------------------------------- */
  const targetMs = new Date(EVENT_START_IST).getTime();
  const cdDays = document.getElementById('cdDays');
  const cdHours = document.getElementById('cdHours');
  const cdMinutes = document.getElementById('cdMinutes');
  const cdSeconds = document.getElementById('cdSeconds');
  const cdGrid = document.getElementById('countdownGrid');
  const cdNote = document.getElementById('countdownNote');
  const cdHeading = document.getElementById('countdownHeading');

  function pad(num) {
    return String(num).padStart(2, '0');
  }

  function updateCountdown() {
    const diff = targetMs - Date.now();
    if (diff <= 0) {
      if (cdHeading) cdHeading.textContent = I18N.blessedHeading;
      if (cdGrid) cdGrid.hidden = true;
      if (cdNote) {
        cdNote.textContent =
          diff > -1000 * 60 * 60 * 14 ? I18N.todayMsg : I18N.pastMsg;
      }
      return;
    }

    const totalSeconds = Math.floor(diff / 1000);
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    if (cdDays) cdDays.textContent = String(days).padStart(2, '0');
    if (cdHours) cdHours.textContent = pad(hours);
    if (cdMinutes) cdMinutes.textContent = pad(minutes);
    if (cdSeconds) cdSeconds.textContent = pad(seconds);
  }

  updateCountdown();
  window.setInterval(updateCountdown, 1000);

  /* -------------------------------------------------------------------
     4. Toast Helper
     ------------------------------------------------------------------- */
  const toastEl = document.getElementById('toast');
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    if (toastTimer) window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toastEl.hidden = true;
    }, 2600);
  }

  /* -------------------------------------------------------------------
     5. Save-the-Date Dialog & .ics Download
     ------------------------------------------------------------------- */
  const calendarDialog = document.getElementById('calendarDialog');
  const saveCalendarBtn = document.getElementById('saveCalendarBtn');
  const closeDialogBtn = document.getElementById('closeDialogBtn');
  const downloadIcsBtn = document.getElementById('downloadIcsBtn');

  saveCalendarBtn?.addEventListener('click', () => {
    if (calendarDialog && typeof calendarDialog.showModal === 'function') {
      calendarDialog.showModal();
    } else {
      downloadIcsFile();
    }
  });

  closeDialogBtn?.addEventListener('click', () => {
    calendarDialog?.close();
  });

  calendarDialog?.addEventListener('click', (event) => {
    if (event.target === calendarDialog) {
      calendarDialog.close();
    }
  });

  function downloadIcsFile() {
    // 8 Feb 2027, 8:00 AM IST (02:30 UTC) to 2:30 PM IST (09:00 UTC)
    const icsLines = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Harish & Ramya//Engagement Invitation//EN',
      'CALSCALE:GREGORIAN',
      'METHOD:PUBLISH',
      'BEGIN:VEVENT',
      'UID:harish-ramya-engagement-20270208@salem',
      'DTSTAMP:20261231T063000Z',
      'DTSTART:20270208T023000Z',
      'DTEND:20270208T090000Z',
      'SUMMARY:' + I18N.icsSummary,
      'DESCRIPTION:' + I18N.icsDesc,
      'LOCATION:AVR Thirumana Mandapam\\, No. 77\\, Dr. Subbarayan Road (Opposite Palace Theatre)\\, Salem Town\\, Salem\\, Tamil Nadu 636001',
      'STATUS:CONFIRMED',
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');

    const blob = new Blob([icsLines], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'harish-ramya-engagement.ics';
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    calendarDialog?.close();
    showToast(I18N.icsDownloaded);
  }

  downloadIcsBtn?.addEventListener('click', downloadIcsFile);

  /* -------------------------------------------------------------------
     6. Copy Venue Address
     ------------------------------------------------------------------- */
  const copyAddressBtn = document.getElementById('copyAddressBtn');
  copyAddressBtn?.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(VENUE_ADDRESS);
      showToast(I18N.addressCopied);
    } catch {
      const area = document.createElement('textarea');
      area.value = VENUE_ADDRESS;
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.appendChild(area);
      area.select();
      document.execCommand('copy');
      area.remove();
      showToast(I18N.addressCopied);
    }
  });

  /* -------------------------------------------------------------------
     7. Share Invitation (Web Share API with Clipboard Fallback)
     ------------------------------------------------------------------- */
  const shareInviteBtn = document.getElementById('shareInviteBtn');
  shareInviteBtn?.addEventListener('click', async () => {
    const shareData = {
      title: I18N.shareTitle,
      text: I18N.shareText,
      url: window.location.href.split('?')[0],
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
        return;
      } catch (err) {
        if (err && err.name === 'AbortError') return;
      }
    }

    try {
      await navigator.clipboard.writeText(shareData.url);
      showToast(I18N.linkCopied);
    } catch {
      showToast(I18N.copyFallback);
    }
  });
})();
