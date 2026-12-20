import { ATELIER_CONTENT, DISCOVER_CONTENT, JOURNAL_ESSAYS, STORIES } from '../data/fuzhouContent.js';

/**
 * Native <dialog> Museum Editorial Modal System (V2)
 * Showcases enhanced REAL web-sourced Fuzhou cultural photographs (public/assets/objects/*.webp)
 * across KEEP THIS MEMORY, ENTER THE ATELIER, DISCOVER, Specimen Dossier, and Journal Essays.
 */
export class ModalSystem {
  constructor({ dialogEl, bodyEl, closeBtn, onOpen, onClose, onEnterStory, soundEngine }) {
    this.dialog = dialogEl;
    this.body = bodyEl;
    this.closeBtn = closeBtn;
    this.onOpen = onOpen || (() => {});
    this.onClose = onClose || (() => {});
    this.onEnterStory = onEnterStory || (() => {});
    this.soundEngine = soundEngine;
    this.savedMemories = new Set();

    this._bindEvents();
  }

  _bindEvents() {
    if (!this.dialog) return;
    this.closeBtn?.addEventListener('click', () => this.close());
    this.dialog.addEventListener('click', (e) => {
      if (e.target === this.dialog) this.close();
    });
    this.dialog.addEventListener('close', () => {
      document.documentElement.classList.remove('has-open-dialog');
      this.onClose();
    });
  }

  _openWithHtml(html) {
    if (!this.dialog || !this.body) return;
    this.body.innerHTML = html;
    document.documentElement.classList.add('has-open-dialog');
    if (!this.dialog.open) this.dialog.showModal();
    this.dialog.scrollTop = 0;
    this.soundEngine?.playClothRustle(0.32);
    this.onOpen();
  }

  close() {
    if (this.dialog?.open) this.dialog.close();
  }

  openMemoryCard(story) {
    const isSaved = this.savedMemories.has(story.id);
    const notesHtml = story.notes
      .map(
        (n) => `
        <div class="modal-note-row">
          <span class="modal-note-tier">${n.tierEn}</span>
          <strong class="modal-note-name">${n.nameEn} · ${n.nameCn}</strong>
          <span class="modal-note-detail">${n.detailEn}</span>
        </div>`
      )
      .join('');

    this._openWithHtml(`
      <div class="modal-memory" style="--modal-accent:${story.theme.accent};">
        <div class="modal-kicker">${story.categoryEn}</div>
        <div class="modal-memory__header">
          <div>
            <h2 id="dialog-title" class="modal-title">${story.titleEn}</h2>
            <p class="modal-title-cn">${story.titleCn} · ${story.vesselNameCn}</p>
          </div>
          <div class="modal-seal" aria-label="Fuzhou lacquer seal ${story.stampCode}">
            <span class="modal-seal__code">${story.stampCode}</span>
            <span class="modal-seal__cn">${story.sealCn}</span>
          </div>
        </div>

        <div class="modal-photo-pair">
          <figure class="modal-photo-frame">
            <img src="${story.photoUrl}" alt="${story.titleCn} 实景风物" loading="eager" />
          </figure>
          <figure class="modal-photo-frame">
            <img src="${story.secondaryPhotoUrl}" alt="${story.districtCn} 文化风物" loading="eager" />
          </figure>
        </div>

        <p class="modal-lead">${story.descriptionCn}</p>

        <div class="modal-divider"></div>

        <div class="modal-grid-2">
          <div>
            <h3 class="modal-subhead">CRAFT ANATOMY · 器物三境</h3>
            <div class="modal-notes">${notesHtml}</div>
          </div>
          <div>
            <h3 class="modal-subhead">COLLECTOR DOSSIER · 藏器铭笺</h3>
            <dl class="modal-dl">
              <dt>EDITION</dt><dd>${story.memoryCard.edition}</dd>
              <dt>ORIGIN</dt><dd>${story.memoryCard.origin}</dd>
              <dt>CRAFT</dt><dd>${story.memoryCard.craft}</dd>
              <dt>HERITAGE</dt><dd>${story.memoryCard.provenance}</dd>
            </dl>
          </div>
        </div>

        <div class="modal-actions">
          <button type="button" class="btn btn--crimson" id="modal-seal-save-btn">
            ${isSaved ? 'TREASURE SEALED · 已落印珍藏' : 'SEAL THIS MEMORY · 落印收藏'}
          </button>
          <button type="button" class="btn btn--ghost-light" id="modal-book-from-memory">
            BOOK VISIT · 预约观展
          </button>
        </div>
        <p class="modal-feedback" id="modal-memory-feedback" role="status" aria-live="polite">
          ${isSaved ? `已封存「${story.vesselNameCn}」电子藏器铭笺 (${story.memoryCard.edition})。` : ''}
        </p>
      </div>
    `);

    const saveBtn = this.body.querySelector('#modal-seal-save-btn');
    const feedback = this.body.querySelector('#modal-memory-feedback');
    saveBtn?.addEventListener('click', () => {
      this.savedMemories.add(story.id);
      this.soundEngine?.playPlant(story.index, 0, 0, 'hero');
      saveBtn.textContent = 'TREASURE SEALED · 已落印珍藏';
      if (feedback) {
        feedback.textContent = `朱印已落：已封存「${story.vesselNameCn}」藏器铭笺 (${story.memoryCard.edition})。`;
      }
    });
    this.body.querySelector('#modal-book-from-memory')?.addEventListener('click', () => {
      this.openDiscover(story.vesselNameCn);
    });
  }

  /** Museum Artifact Dossier triggered when inspecting a real Fuzhou specimen */
  openArtifactDossier(specimen) {
    const story = STORIES[specimen.storyIndex] || STORIES[0];
    const photoSrc = specimen.photoUrl || `./assets/objects/${specimen.id}.webp`;
    const displayCn = specimen.fullNameCn || specimen.nameCn || '';
    const sourceText = specimen.sourceTitle
      ? `${specimen.sourceTitle}${specimen.sourceLicense ? ` · ${specimen.sourceLicense}` : ''}`
      : 'Wikimedia Commons · Open Cultural Heritage';
    const sourceLinkHtml = specimen.sourceUrl
      ? `<a href="${specimen.sourceUrl}" target="_blank" rel="noopener noreferrer">SOURCE &rarr;</a>`
      : '';

    this._openWithHtml(`
      <div class="modal-artifact" style="--modal-accent:${story.theme.accent};">
        <div class="modal-kicker">${specimen.storyCode || `FUZHOU HERITAGE · ${story.code}`}</div>
        <h2 id="dialog-title" class="modal-title">${specimen.nameEn}</h2>
        <p class="modal-title-cn">${displayCn}${specimen.latin ? ` · <em>${specimen.latin}</em>` : ''}</p>

        <div class="modal-artifact__layout">
          <figure class="modal-artifact__photo">
            <img src="${photoSrc}" alt="${displayCn} 福州非遗风物实拍" loading="eager" />
            <figcaption class="modal-artifact__credit">
              <span>${sourceText}</span>
              ${sourceLinkHtml}
            </figcaption>
          </figure>
          <div class="modal-artifact__copy">
            <p class="modal-lead">${specimen.note || ''}</p>
            <div class="modal-divider"></div>
            <p class="modal-subhead">LINKED TREASURE · 所属非遗三宝</p>
            <p class="modal-lead-en">${story.code} / ${story.titleEn} · ${story.vesselNameCn}</p>
            <p class="modal-note-detail">${story.descriptionCn}</p>
            <div class="modal-actions">
              <button type="button" class="btn btn--crimson" id="modal-artifact-enter-story">
                STEP INTO ${story.titleEn}
              </button>
            </div>
          </div>
        </div>
      </div>
    `);

    this.body.querySelector('#modal-artifact-enter-story')?.addEventListener('click', () => {
      this.close();
      this.onEnterStory(story.index);
    });
  }

  openAtelierDossier() {
    const d = ATELIER_CONTENT.dossierModal;
    const photosHtml = (d.galleryPhotos || [])
      .map(
        (ph) => `
        <figure class="modal-photo-frame">
          <img src="${ph.url}" alt="${ph.caption}" loading="eager" />
          <figcaption>${ph.caption}</figcaption>
        </figure>`
      )
      .join('');

    const pillarsHtml = d.pillars
      .map(
        (p, idx) => `
        <article class="modal-pillar">
          <span class="modal-pillar__index">0${idx + 1}</span>
          <h3 class="modal-pillar__title">${p.title}</h3>
          <p class="modal-pillar__body">${p.detail}</p>
        </article>`
      )
      .join('');

    this._openWithHtml(`
      <div class="modal-atelier">
        <div class="modal-kicker">03 / THE ATELIER · FUZHOU</div>
        <h2 id="dialog-title" class="modal-title">${d.titleEn}</h2>
        <p class="modal-title-cn">${d.titleCn}</p>
        <p class="modal-lead">${d.intro}</p>
        <div class="modal-photo-trio">${photosHtml}</div>
        <div class="modal-pillars">${pillarsHtml}</div>
        <div class="modal-footer-strip">
          <span>${d.address}</span>
          <button type="button" class="btn btn--crimson" id="modal-atelier-book">REQUEST VISIT · 预约到访</button>
        </div>
      </div>
    `);

    this.body.querySelector('#modal-atelier-book')?.addEventListener('click', () => {
      this.openDiscover();
    });
  }

  openDiscover(preferredArtifact = '') {
    const d = DISCOVER_CONTENT;
    const optionsHtml = d.sessions.map((s) => `<option value="${s.id}">${s.label}</option>`).join('');

    this._openWithHtml(`
      <div class="modal-discover">
        <div class="modal-kicker">BY APPOINTMENT · 福州三坊七巷</div>
        <h2 id="dialog-title" class="modal-title">${d.titleEn}</h2>
        <p class="modal-title-cn">${d.titleCn}</p>
        <div class="modal-discover-banner">
          <img src="${d.heroPhotoUrl}" alt="福州上下杭古桥水岸风貌" loading="eager" />
          <p class="modal-lead">${d.subtitle}</p>
        </div>

        <div class="modal-info-bar">
          <div>
            <span class="modal-info-label">HOURS</span>
            <p>${d.hours}</p>
          </div>
          <div>
            <span class="modal-info-label">ADDRESS</span>
            <p>${d.address}</p>
          </div>
        </div>

        <form id="discover-rsvp-form" class="modal-form">
          <div class="modal-form__row">
            <label class="modal-field">
              <span>YOUR NAME · 姓名</span>
              <input type="text" name="guestName" required placeholder="林先生 / 陈女士" autocomplete="name" />
            </label>
            <label class="modal-field">
              <span>CONTACT · 联系方式</span>
              <input type="text" name="contact" required placeholder="手机号或电子邮箱" />
            </label>
          </div>

          <div class="modal-form__row">
            <label class="modal-field">
              <span>SESSION · 场次</span>
              <select name="session">${optionsHtml}</select>
            </label>
            <label class="modal-field">
              <span>PREFERRED TREASURE · 偏爱器物</span>
              <input type="text" name="preferred" value="${preferredArtifact}" placeholder="脱胎葫芦漆瓶 / 半展油纸伞 / 寿山石方印" />
            </label>
          </div>

          <div class="modal-actions">
            <button type="submit" class="btn btn--crimson">CONFIRM INVITATION · 提交预约</button>
          </div>
          <p id="discover-form-status" class="modal-feedback" role="status" aria-live="polite"></p>
        </form>
      </div>
    `);

    const form = this.body.querySelector('#discover-rsvp-form');
    const status = this.body.querySelector('#discover-form-status');
    form?.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(form);
      const guest = String(fd.get('guestName') || '').trim() || '贵客';
      this.soundEngine?.playDrop();
      if (status) {
        status.textContent = `已登记预约：静候 ${guest} 莅临福州三坊七巷衣锦坊 24 号，非遗三宝展台与夏布绣架将为您留席。`;
      }
      form.reset();
    });
  }

  openJournalEssay(essayId) {
    const essay = JOURNAL_ESSAYS.find((e) => e.id === essayId) || JOURNAL_ESSAYS[0];
    const bodyHtml = essay.paragraphs.map((p) => `<p class="modal-essay__p">${p}</p>`).join('');

    this._openWithHtml(`
      <article class="modal-essay">
        <div class="modal-essay__meta">
          <span class="modal-essay__issue">${essay.issue}</span>
          <span>${essay.dateEn}</span>
          <span>${essay.readTime}</span>
        </div>
        <h2 id="dialog-title" class="modal-title">${essay.titleEn}</h2>
        <p class="modal-title-cn">${essay.titleCn}</p>
        ${
          essay.photoUrl
            ? `<figure class="modal-essay__banner"><img src="${essay.photoUrl}" alt="${essay.titleCn}" loading="eager" /></figure>`
            : ''
        }
        <div class="modal-divider"></div>
        <div class="modal-essay__content">${bodyHtml}</div>
        <div class="modal-footer-strip">
          <span>MINDU &amp; BLOOM JOURNAL</span>
          <button type="button" class="btn btn--ghost-light" id="modal-essay-close-btn">RETURN</button>
        </div>
      </article>
    `);

    this.body.querySelector('#modal-essay-close-btn')?.addEventListener('click', () => this.close());
  }
}
