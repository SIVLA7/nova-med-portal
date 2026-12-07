function renderBodyMapComponent() {
  const zone = BODY_ZONES.find(z => z.id === MED_STATE.selectedZoneId) || BODY_ZONES[0];
  const isBack = MED_STATE.bodyView === 'back';

  const getFill = (id) => MED_STATE.selectedZoneId === id ? "#0D9488" : "#94A3B8";
  const getOpacity = (id) => MED_STATE.selectedZoneId === id ? "0.88" : "0.35";
  const getClass = (id) => MED_STATE.selectedZoneId === id ? "body-zone active" : "body-zone";

  return `
    <div class="card">
      <div class="card-header">
        <span class="card-title">1. Локализация жалоб</span>
        <span class="badge badge-teal">8 зон</span>
      </div>

      <!-- Переключатель ракурса -->
      <div style="display:flex;gap:6px;margin-bottom:12px;background:var(--bg-page);padding:4px;border-radius:8px;border:1px solid var(--border);">
        <button data-view="front" style="flex:1;padding:6px;border:none;border-radius:6px;font-family:inherit;font-size:12px;font-weight:700;cursor:pointer;background:${!isBack ? '#fff' : 'transparent'};color:${!isBack ? 'var(--teal)' : 'var(--text-secondary)'};box-shadow:${!isBack ? 'var(--shadow-sm)' : 'none'};">
          Вид спереди
        </button>
        <button data-view="back" style="flex:1;padding:6px;border:none;border-radius:6px;font-family:inherit;font-size:12px;font-weight:700;cursor:pointer;background:${isBack ? '#fff' : 'transparent'};color:${isBack ? 'var(--teal)' : 'var(--text-secondary)'};box-shadow:${isBack ? 'var(--shadow-sm)' : 'none'};">
          Вид со спины
        </button>
      </div>

      <div class="body-stage" style="flex:1;justify-content:center;padding:18px 10px;">
        <svg viewBox="0 0 260 470" style="width: 245px; height: 435px;">
          <!-- Анатомический силуэт -->
          <path d="M130,16 C150,16 164,32 164,52 C164,68 154,82 144,87 L186,104 C200,110 208,125 208,144 L214,252 C214,262 200,262 197,252 L187,156 L178,156 L183,275 L176,442 C176,454 157,454 155,442 L136,298 L124,298 L105,442 C103,454 84,454 84,442 L77,275 L82,156 L73,156 L63,252 C60,262 46,262 46,252 L52,144 C52,125 60,110 74,104 L116,87 C106,82 96,68 96,52 C96,32 110,16 130,16 Z"
                fill="#E2E8F0" stroke="#94A3B8" stroke-width="1.6" />

          <!-- 1. Голова -->
          <circle class="${getClass('head')}" data-zone="head" cx="130" cy="46" r="24"
                  fill="${getFill('head')}" fill-opacity="${getOpacity('head')}" stroke="#0F766E" stroke-width="1.5" />

          <!-- 2. Шея / ЛОР -->
          <rect class="${getClass('neck')}" data-zone="neck" x="114" y="74" width="32" height="22" rx="8"
                fill="${getFill('neck')}" fill-opacity="${getOpacity('neck')}" stroke="#0F766E" stroke-width="1.5" />

          ${!isBack ? `
            <!-- 3. Сердце и грудина (Спереди) -->
            <rect class="${getClass('chest')}" data-zone="chest" x="92" y="102" width="76" height="42" rx="10"
                  fill="${getFill('chest')}" fill-opacity="${getOpacity('chest')}" stroke="#0F766E" stroke-width="1.5" />

            <!-- 4. Лёгкие / Дыхание (Спереди) -->
            <rect class="${getClass('lungs')}" data-zone="lungs" x="92" y="148" width="76" height="36" rx="10"
                  fill="${getFill('lungs')}" fill-opacity="${getOpacity('lungs')}" stroke="#0F766E" stroke-width="1.5" />

            <!-- 5. Брюшная полость / ЖКТ -->
            <rect class="${getClass('abdomen')}" data-zone="abdomen" x="94" y="188" width="72" height="68" rx="12"
                  fill="${getFill('abdomen')}" fill-opacity="${getOpacity('abdomen')}" stroke="#0F766E" stroke-width="1.5" />
          ` : `
            <!-- 6. Позвоночник и поясница (Со спины) -->
            <rect class="${getClass('spine')}" data-zone="spine" x="104" y="102" width="52" height="154" rx="14"
                  fill="${getFill('spine')}" fill-opacity="${getOpacity('spine')}" stroke="#0F766E" stroke-width="1.5" />
          `}

          <!-- 7. Верхние конечности (Левая и правая руки) -->
          <rect class="${getClass('arms')}" data-zone="arms" x="50" y="114" width="24" height="132" rx="10"
                fill="${getFill('arms')}" fill-opacity="${getOpacity('arms')}" stroke="#0F766E" stroke-width="1.5" />
          <rect class="${getClass('arms')}" data-zone="arms" x="186" y="114" width="24" height="132" rx="10"
                fill="${getFill('arms')}" fill-opacity="${getOpacity('arms')}" stroke="#0F766E" stroke-width="1.5" />

          <!-- 8. Нижние конечности и суставы -->
          <rect class="${getClass('joints')}" data-zone="joints" x="86" y="264" width="88" height="155" rx="14"
                fill="${getFill('joints')}" fill-opacity="${getOpacity('joints')}" stroke="#0F766E" stroke-width="1.5" />
        </svg>
      </div>

      <div style="margin-top: 14px; padding: 12px 14px; background: var(--teal-soft); border-radius: 10px; border: 1px solid var(--teal-light);">
        <div style="font-size: 11px; color: var(--teal-hover); font-weight: 700; text-transform: uppercase; letter-spacing: 0.04em;">Активная зона осмотра:</div>
        <div style="font-size: 14px; font-weight: 800; color: var(--text-main); margin-top: 2px;">${zone.name}</div>
      </div>
    </div>
  `;
}
