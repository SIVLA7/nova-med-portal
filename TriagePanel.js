function calculateTriage() {
  const zone = BODY_ZONES.find(z => z.id === MED_STATE.selectedZoneId) || BODY_ZONES[0];
  const tempVal = parseFloat(MED_STATE.temp) || 36.6;
  const pulseVal = parseInt(MED_STATE.pulse, 10) || 75;
  const spo2Val = parseInt(MED_STATE.spo2, 10) || 98;
  const score = zone.baseRisk + MED_STATE.selectedSymptoms.length + (MED_STATE.painLevel >= 7 ? 3 : 0) + (tempVal >= 38.0 ? 3 : 0) + (pulseVal >= 100 ? 2 : 0) + (spo2Val <= 94 ? 3 : 0);

  if (score >= 9) {
    return {
      level: "Срочная консультация (в течение 30 мин)",
      badge: "badge-red",
      summary: `Высокий клинический индекс (${score}/15). Рекомендуется приоритетный видеоприём дежурного врача и контроль показателей.`
    };
  }
  if (score >= 5) {
    return {
      level: "Повышенный приоритет (сегодня)",
      badge: "badge-amber",
      summary: `Умеренно выраженная симптоматика (${score}/15). Сформирована карта для профильного специалиста (${zone.specialty}).`
    };
  }
  return {
    level: "Плановый осмотр",
    badge: "badge-teal",
    summary: `Стабильные витальные показатели (${score}/15). Рекомендуется плановая онлайн-консультация в выбранную дату.`
  };
}

function renderPatientPortal() {
  const zone = BODY_ZONES.find(z => z.id === MED_STATE.selectedZoneId) || BODY_ZONES[0];
  const triage = calculateTriage();
  const slots = ["10:30", "12:00", "14:15", "16:30", "18:00", "19:30"];
  const anamnesisOptions = ["Без хронических болезней", "Гипертония", "Аллергия на лекарства", "Принимаю препараты"];
  
  const now = new Date();
  const todayDate = now.getDate();
  const daysInMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
  const monthNames = ["Январь", "Февраль", "Март", "Апрель", "Май", "Июнь", "Июль", "Август", "Сентябрь", "Октябрь", "Ноябрь", "Декабрь"];
  const monthGenitive = ["янв", "фев", "мар", "апр", "мая", "июн", "июл", "авг", "сен", "окт", "ноя", "дек"];
  const monthFullGenitive = ["января", "февраля", "марта", "апреля", "мая", "июня", "июля", "августа", "сентября", "октября", "ноября", "декабря"];
  const currentMonthTitle = `${monthNames[now.getMonth()]} ${now.getFullYear()}`;
  const shortMonth = monthGenitive[now.getMonth()];
  const fullMonth = monthFullGenitive[now.getMonth()];
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);


  return `
    <div class="grid-3-cols">
      ${renderBodyMapComponent()}

      <div class="card" style="justify-content: space-between; gap: 16px;">
        <div>
          <div class="card-header">
            <span class="card-title">2. Жалобы и биометрия</span>
            <span class="badge badge-blue">${zone.specialty}</span>
          </div>

          <div style="font-size: 13px; font-weight: 700; color: var(--text-secondary); margin-bottom: 10px;">
            Отметьте беспокоящие симптомы (${MED_STATE.selectedSymptoms.length} выбрано):
          </div>
          <div class="chips-grid-2">
            ${zone.symptoms.map(sym => {
              const active = MED_STATE.selectedSymptoms.includes(sym);
              return `<button class="chip ${active ? 'selected' : ''}" data-symptom="${sym}"><span class="chip-icon">${active ? '✓' : '+'}</span><span class="chip-text">${sym}</span></button>`;
            }).join('')}
          </div>

          <div style="margin-bottom: 16px; padding: 12px 14px; background: var(--bg-subtle); border-radius: 10px; border: 1px solid var(--border);">
            <div style="display: flex; justify-content: space-between; align-items: center; gap: 10px; font-size: 13px; margin-bottom: 8px;">
              <span style="color: var(--text-secondary); font-weight: 700; line-height: 1.35;">Интенсивность болевого синдрома (ВАШ):</span>
              <strong class="mono" style="color: var(--teal); white-space: nowrap; flex-shrink: 0; font-size: 14px;">${MED_STATE.painLevel} / 10</strong>
            </div>
            <input type="range" id="pain-slider" min="1" max="10" value="${MED_STATE.painLevel}" style="width: 100%; accent-color: var(--teal); cursor: pointer;" />
          </div>

          <div style="font-size: 13px; font-weight: 700; color: var(--text-secondary); margin-bottom: 8px;">
            Витальные показатели (если измеряли):
          </div>
          <div class="vitals-grid" style="margin-bottom: 14px;">
            <div class="vital-box">
              <label>Температура (°C)</label>
              <input type="text" class="mono" id="inp-temp" value="${MED_STATE.temp}" />
            </div>
            <div class="vital-box">
              <label>Пульс (уд/мин)</label>
              <input type="text" class="mono" id="inp-pulse" value="${MED_STATE.pulse}" />
            </div>
            <div class="vital-box">
              <label>Давление АД (мм рт. ст.)</label>
              <input type="text" class="mono" id="inp-bp" value="${MED_STATE.bp}" />
            </div>
            <div class="vital-box">
              <label>Сатурация SpO₂ (%)</label>
              <input type="text" class="mono" id="inp-spo2" value="${MED_STATE.spo2}" />
            </div>
          </div>

          <div style="font-size: 13px; font-weight: 700; color: var(--text-secondary); margin-bottom: 8px;">
            Анамнез и отягощающие факторы:
          </div>
          <div class="chips-grid-2">
            ${anamnesisOptions.map(tag => {
              const active = MED_STATE.anamnesisTags.includes(tag);
              return `<button class="chip ${active ? 'selected' : ''}" data-anamnesis="${tag}"><span class="chip-icon">${active ? '✓' : '+'}</span><span class="chip-text">${tag}</span></button>`;
            }).join('')}
          </div>
        </div>

        <div>
          <div style="font-size: 13px; font-weight: 700; color: var(--text-secondary); margin-bottom: 6px;">
            Комментарий своими словами (если жалобы нет в списке):
          </div>
          <textarea id="inp-comment" rows="2" placeholder="Например: симптомы усиливаются после нагрузки или вечером..." style="width: 100%; padding: 10px 12px; border: 1px solid var(--border-strong); border-radius: 8px; font-family: inherit; font-size: 13px; color: var(--text-main); resize: none;">${MED_STATE.patientComment || ''}</textarea>
        </div>
      </div>

            <div class="card" style="justify-content: space-between; gap: 16px;">
        <div style="display: flex; flex-direction: column; gap: 14px;">
          <div class="card-header" style="margin-bottom: 0;">
            <span class="card-title">3. AI-оценка состояния</span>
            <span class="badge ${triage.badge}">AI-скрининг</span>
          </div>

          <div style="padding: 12px 14px; border-radius: 10px; background: var(--bg-subtle); border: 1px solid var(--border);">
            <div style="font-size: 12px; color: var(--text-secondary); margin-bottom: 3px;">Рекомендуемый маршрут:</div>
            <div style="font-size: 15px; font-weight: 800; color: var(--text-main); margin-bottom: 6px;">${triage.level}</div>
            <p style="font-size: 13px; color: var(--text-secondary); line-height: 1.5;">${triage.summary}</p>
          </div>

          <div class="calendar-box">
            <div style="display: flex; justify-content: space-between; align-items: center;">
              <strong style="font-size: 13px;">${currentMonthTitle} • Выбор даты</strong>
              <span style="font-size: 12px; color: var(--teal); font-weight: 700;">${MED_STATE.selectedDay} ${shortMonth}</span>
            </div>
            <div class="cal-grid">
              <div class="cal-head">ПН</div><div class="cal-head">ВТ</div><div class="cal-head">СР</div>
              <div class="cal-head">ЧТ</div><div class="cal-head">ПТ</div><div class="cal-head">СБ</div><div class="cal-head">ВС</div>
              ${days.map(d => {
                const disabled = d < todayDate;
                const active = d === MED_STATE.selectedDay;
                return `<button class="cal-day mono ${disabled ? 'disabled' : ''} ${active ? 'active' : ''}" data-day="${d}" ${disabled ? 'disabled' : ''}>${d}</button>`;
              }).join('')}
            </div>
          </div>

          <div>
            <div style="font-size: 13px; font-weight: 700; color: var(--text-secondary); margin-bottom: 8px;">
              Свободное время (${MED_STATE.selectedDay} ${fullMonth}):
            </div>
            <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px;">
              ${slots.map(slot => `
                <button class="chip slot-chip mono ${MED_STATE.selectedSlot === slot ? 'selected' : ''}" data-slot="${slot}">
                  ${slot}
                </button>
              `).join('')}
            </div>
          </div>


          <div style="padding: 12px 14px; border-radius: 8px; background: var(--blue-soft); border: 1px solid #BAE6FD; font-size: 12px; color: var(--text-main);">
            <strong style="color: var(--blue); display: block; margin-bottom: 4px;">Подготовка к онлайн-приёму:</strong>
            ${zone.prep.map(p => `<div>• ${p}</div>`).join('')}
          </div>
        </div>

        <div>
          <div style="margin-bottom: 12px;">
            <label style="display: block; font-size: 12px; font-weight: 700; color: var(--text-secondary); margin-bottom: 4px;">
              Пациент (Имя и возраст для медкарты):
            </label>
            <input type="text" id="inp-patient-name" value="${MED_STATE.patientName}" style="width: 100%; padding: 9px 12px; border: 1px solid var(--border-strong); border-radius: 8px; font-family: inherit; font-size: 13px; font-weight: 600; color: var(--text-main);" />
          </div>

          ${MED_STATE.bookingConfirmed ? `
            <div style="padding: 12px 14px; border-radius: 10px; background: var(--teal-soft); border: 1px solid var(--teal); color: var(--teal-hover); font-size: 13px;">
              <strong>✓ Запись подтверждена (${MED_STATE.selectedDay} ${shortMonth}, ${MED_STATE.selectedSlot})</strong><br/>
              Электронная карта передана врачу в рабочий кабинет.
            </div>
          ` : `
            <button class="btn-primary" id="confirm-booking-btn" style="width: 100%; padding: 13px; font-size: 14px;">
              Записаться и передать карту врачу →
            </button>
          `}
        </div>
      </div>
    </div>

    <div class="swipe-hint-mobile">← Свайпайте карточки влево для просмотра →</div>
    <div class="bottom-widgets-grid">
      <div class="card" style="padding: 18px 20px;">
        <div class="card-header" style="margin-bottom: 12px; padding-bottom: 10px; gap: 10px;">
          <span class="card-title" style="font-size: 14px; line-height: 1.35;">Прикреплённые анализы и снимки</span>
          <span class="badge badge-teal" style="white-space: nowrap; flex-shrink: 0;">AI OCR</span>
        </div>
        <div style="display: flex; flex-direction: column; gap: 6px; margin-bottom: 12px;">
          ${(MED_STATE.attachedFiles || []).map((f) => `
            <div style="display: flex; justify-content: space-between; align-items: center; gap: 8px; padding: 8px 10px; background: var(--bg-subtle); border: 1px solid var(--border); border-radius: 7px; font-size: 12px;">
              <span style="overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">📄 ${f}</span>
              <span style="color: var(--teal); font-weight: 700; font-size: 11px; flex-shrink: 0; white-space: nowrap;">Распознано ✓</span>
            </div>
          `).join('')}
        </div>
        <button class="btn-secondary btn-attach-split" id="attach-demo-file-btn">
          <span class="attach-plus">+</span>
          <span class="attach-label">Прикрепить новый результат<br/>(PDF / DICOM)</span>
        </button>
      </div>

      <div class="card" style="padding: 18px 20px;">
        <div class="card-header" style="margin-bottom: 12px; padding-bottom: 10px; gap: 10px;">
          <span class="card-title" style="font-size: 14px; line-height: 1.35;">Динамика пульса и АД за 7 дней</span>
          <span class="badge badge-blue" style="white-space: nowrap; flex-shrink: 0;">Мониторинг</span>
        </div>
        <div style="display: flex; align-items: flex-end; gap: 8px; height: 68px; padding-top: 8px;">
          ${[72, 76, 84, 79, 91, 86, parseInt(MED_STATE.pulse, 10) || 88].map((val, i) => `
            <div style="flex: 1; display: flex; flex-direction: column; align-items: center; gap: 4px;">
              <div style="width: 100%; height: ${Math.min(48, Math.max(16, val - 45))}px; background: ${i === 6 ? 'var(--teal)' : '#CBD5E1'}; border-radius: 4px;"></div>
              <span class="mono" style="font-size: 11px; color: var(--text-secondary);">${val}</span>
            </div>
          `).join('')}
        </div>
      </div>

      <div class="card" style="padding: 18px 20px; justify-content: space-between;">
        <div class="card-header" style="margin-bottom: 10px; padding-bottom: 10px; gap: 10px;">
          <span class="card-title" style="font-size: 14px; line-height: 1.35;">Дежурная служба телемедицины</span>
          <span class="badge badge-teal" style="white-space: nowrap; flex-shrink: 0;">● Онлайн</span>
        </div>
        <p style="font-size: 13px; color: var(--text-secondary); line-height: 1.5;">
          Сейчас на смене <strong style="color: var(--text-main);">14 профильных врачей</strong>. Среднее время подключения к видеоконсультации — <strong style="color: var(--teal);">4 минуты</strong>.
        </p>
        <div style="display: flex; justify-content: space-between; align-items: center; gap: 8px; margin-top: 10px; padding-top: 8px; border-top: 1px solid var(--border); font-size: 11px; color: var(--text-secondary);">
          <span>Шифрование медкарты: AES-256</span>
          <span style="color: var(--teal); font-weight: 700; white-space: nowrap; flex-shrink: 0;">152-ФЗ / GDPR Ready</span>
        </div>
      </div>
    </div>
  `;
}
