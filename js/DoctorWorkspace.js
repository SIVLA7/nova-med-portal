function renderDoctorWorkspace() {
  const patient = MED_STATE.patients.find(p => p.id === MED_STATE.activePatientId) || MED_STATE.patients[0];
  const icdSuggestions = [
    { code: "I10", name: "Эссенциальная (первичная) гипертензия" },
    { code: "G43.9", name: "Мигрень неуточнённая / Цефалгия" },
    { code: "M54.5", name: "Боль внизу спины (Люмбалгия)" }
  ];

  return `
    <div class="grid-doctor" style="align-items: stretch;">
      <!-- Левая колонка: Очередь + Статистика смены -->
      <div class="card" style="display: flex; flex-direction: column; justify-content: space-between;">
        <div>
          <div class="card-header">
            <span class="card-title">Очередь пациентов</span>
            <span class="badge badge-teal">${MED_STATE.patients.length} в работе</span>
          </div>
          <div>
            ${MED_STATE.patients.map(pt => `
              <div class="patient-item ${pt.id === patient.id ? 'active' : ''}" data-patient="${pt.id}">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px; gap: 6px;">
                  <strong style="font-size: 13px;">${pt.name}</strong>
                  <span class="badge ${pt.done ? 'badge-teal' : pt.badgeClass}" style="white-space: nowrap;">
                    ${pt.done ? 'Завершён ✓' : pt.urgency}
                  </span>
                </div>
                <div style="font-size: 11px; color: var(--text-secondary); margin-bottom: 6px;">${pt.time} • ${pt.zone}</div>
                <p style="font-size: 12px; color: var(--text-main); line-height: 1.45;">${pt.complaints}</p>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- Мини-сводка смены врача внизу левой колонки -->
        <div style="margin-top: 20px; padding: 14px; background: var(--bg-subtle); border: 1px solid var(--border); border-radius: 10px;">
          <div style="font-size: 11px; font-weight: 700; color: var(--text-secondary); text-transform: uppercase; margin-bottom: 8px;">
            Показатели смены • Телемедицина
          </div>
          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px; font-size: 12px;">
            <div>
              <span style="color: var(--text-secondary); display: block; font-size: 11px;">Принято сегодня</span>
              <strong class="mono" style="font-size: 15px; color: var(--teal);">9 / 12</strong>
            </div>
            <div>
              <span style="color: var(--text-secondary); display: block; font-size: 11px;">Ср. время приёма</span>
              <strong class="mono" style="font-size: 15px;">14 мин</strong>
            </div>
          </div>
        </div>
      </div>

      <!-- Правая колонка: Карта приёма -->
      <div class="card" style="display: flex; flex-direction: column; gap: 18px;">
        <div class="card-header" style="margin-bottom: 0;">
          <div>
            <span class="card-title" style="font-size: 18px;">${patient.name}</span>
            <p style="font-size: 12px; color: var(--text-secondary); margin-top: 2px;">ID карты: ${patient.id} • Профиль: ${patient.zone}</p>
          </div>
          <span class="badge ${patient.done ? 'badge-teal' : patient.badgeClass}">
            ${patient.done ? 'Приём завершён ✓' : patient.urgency}
          </span>
        </div>

        <!-- Витальные показатели -->
        <div style="display: grid; grid-template-columns: repeat(5, 1fr); gap: 10px;">
          <div class="vital-box">
            <label>Температура</label>
            <strong class="mono" style="font-size: 15px;">${patient.vitals.temp} °C</strong>
          </div>
          <div class="vital-box">
            <label>Пульс</label>
            <strong class="mono" style="font-size: 15px;">${patient.vitals.pulse} уд/м</strong>
          </div>
          <div class="vital-box">
            <label>Давление (АД)</label>
            <strong class="mono" style="font-size: 15px;">${patient.vitals.bp}</strong>
          </div>
          <div class="vital-box">
            <label>Сатурация SpO₂</label>
            <strong class="mono" style="font-size: 15px;">${patient.vitals.spo2 || 98}%</strong>
          </div>
          <div class="vital-box">
            <label>Шкала боли</label>
            <strong class="mono" style="font-size: 15px; color: var(--teal);">${patient.vitals.pain} / 10</strong>
          </div>
        </div>

        <!-- Сводка AI-скрининга + Документы -->
        <div style="padding: 14px; background: var(--blue-soft); border-radius: 10px; border: 1px solid #BAE6FD;">
          <div style="font-size: 11px; font-weight: 700; color: var(--blue); text-transform: uppercase; letter-spacing: 0.05em; margin-bottom: 4px;">
            Сводка предварительного AI-скрининга
          </div>
          <p style="font-size: 13px; color: var(--text-main);">${patient.complaints}</p>
        </div>

        ${(patient.files && patient.files.length) ? `
          <div style="display: flex; align-items: center; gap: 8px; flex-wrap: wrap;">
            <span style="font-size: 12px; font-weight: 700; color: var(--text-secondary);">Документы пациента:</span>
            ${patient.files.map(f => `<span class="badge badge-teal">📄 ${f}</span>`).join('')}
          </div>
        ` : ''}

        <!-- AI-подсказка диагноза по МКБ-10 -->
        <div style="padding: 12px 14px; background: var(--teal-soft); border: 1px solid var(--teal-light); border-radius: 10px;">
          <div style="font-size: 11px; font-weight: 700; color: var(--teal-hover); text-transform: uppercase; margin-bottom: 8px;">
            AI-ассистент врача • Предварительный код МКБ-10:
          </div>
          <div style="display: flex; flex-wrap: wrap; gap: 8px;">
            ${icdSuggestions.map(item => {
              const full = `${item.code} — ${item.name}`;
              const selected = MED_STATE.selectedIcd === full;
              return `<button class="chip ${selected ? 'selected' : ''}" data-icd="${full}" style="font-size: 12px;">${selected ? '✓ ' : ''}<strong class="mono">${item.code}</strong> ${item.name}</button>`;
            }).join('')}
          </div>
        </div>

        <!-- Конструктор анализов -->
        <div>
          <div style="font-size: 13px; font-weight: 700; margin-bottom: 8px;">Назначить диагностику и анализы:</div>
          <div style="display: flex; flex-wrap: wrap; gap: 8px;">
            ${LAB_TESTS.map(lab => {
              const active = MED_STATE.orderedLabs.includes(lab);
              return `<button class="chip ${active ? 'selected' : ''}" data-lab="${lab}">${active ? '✓ ' : '+ '}${lab}</button>`;
            }).join('')}
          </div>
        </div>

        <!-- План терапии + Быстрые шаблоны -->
        <div>
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px; flex-wrap: wrap; gap: 8px;">
            <span style="font-size: 13px; font-weight: 700;">План терапии и рекомендации:</span>
            <div style="display: flex; gap: 6px; flex-wrap: wrap;">
              <button class="chip" data-preset="Контроль АД 2 раза в день + ограничение соли" style="padding: 4px 10px; font-size: 11px;">+ Режим и АД</button>
              <button class="chip" data-preset="Повторная видеоконсультация через 7 дней по итогам анализов" style="padding: 4px 10px; font-size: 11px;">+ Повторный приём</button>
            </div>
          </div>
          <div>
            ${MED_STATE.prescriptions.map((rx, idx) => `
              <div class="rx-row">
                <span>${idx + 1}. ${rx}</span>
                <button data-del-rx="${idx}" style="border: none; background: transparent; color: var(--red); cursor: pointer; font-weight: 700;">✕</button>
              </div>
            `).join('')}
          </div>
          <div style="display: flex; gap: 8px; margin-top: 10px;">
            <input type="text" id="new-rx-input" placeholder="Добавить препарат, дозировку или рекомендацию..." style="flex: 1; padding: 10px 12px; border: 1px solid var(--border-strong); border-radius: 8px; font-family: inherit; font-size: 13px;" />
            <button class="btn-secondary" id="add-rx-btn">+ Добавить</button>
          </div>
        </div>

        <!-- Кнопки завершения приёма и печати выписки -->
        <div style="display: flex; justify-content: space-between; align-items: center; gap: 12px; padding-top: 14px; border-top: 1px solid var(--border); margin-top: auto; flex-wrap: wrap;">
          <button class="btn-secondary" id="complete-visit-btn">
            ${patient.done ? '✓ Приём закрыт' : 'Завершить приём и закрыть карту'}
          </button>
          <button class="btn-primary" id="print-summary-btn">Сформировать и распечатать выписку</button>
        </div>
      </div>
    </div>
  `;
}


function renderApp() {
  const root = document.getElementById('app-root');
  if (!root) return;

  root.innerHTML = MED_STATE.role === 'patient' ? renderPatientPortal() : renderDoctorWorkspace();
  bindAppEvents();
}

function bindAppEvents() {
  document.querySelectorAll('[data-view]').forEach(btn => {
    btn.onclick = () => {
      MED_STATE.bodyView = btn.dataset.view;
      MED_STATE.selectedZoneId = btn.dataset.view === 'back' ? 'spine' : 'chest';
      const zone = BODY_ZONES.find(z => z.id === MED_STATE.selectedZoneId);
      MED_STATE.selectedSymptoms = zone ? [zone.symptoms[0]] : [];
      MED_STATE.bookingConfirmed = false;
      renderApp();
    };
  });

  document.querySelectorAll('.body-zone').forEach(el => {
    el.onclick = () => {
      MED_STATE.selectedZoneId = el.dataset.zone;
      const zone = BODY_ZONES.find(z => z.id === MED_STATE.selectedZoneId);
      MED_STATE.selectedSymptoms = zone ? [zone.symptoms[0]] : [];
      MED_STATE.bookingConfirmed = false;
      renderApp();
    };
  });

  document.querySelectorAll('[data-symptom]').forEach(btn => {
    btn.onclick = () => {
      const sym = btn.dataset.symptom;
      if (MED_STATE.selectedSymptoms.includes(sym)) {
        MED_STATE.selectedSymptoms = MED_STATE.selectedSymptoms.filter(s => s !== sym);
      } else {
        MED_STATE.selectedSymptoms.push(sym);
      }
      MED_STATE.bookingConfirmed = false;
      renderApp();
    };
  });

  document.querySelectorAll('[data-anamnesis]').forEach(btn => {
    btn.onclick = () => {
      const tag = btn.dataset.anamnesis;
      if (MED_STATE.anamnesisTags.includes(tag)) {
        MED_STATE.anamnesisTags = MED_STATE.anamnesisTags.filter(t => t !== tag);
      } else {
        MED_STATE.anamnesisTags.push(tag);
      }
      renderApp();
    };
  });

  const inpComment = document.getElementById('inp-comment');
  if (inpComment) inpComment.oninput = () => { MED_STATE.patientComment = inpComment.value; };

  const inpName = document.getElementById('inp-patient-name');
  if (inpName) inpName.oninput = () => { MED_STATE.patientName = inpName.value; };


  const painSlider = document.getElementById('pain-slider');
  if (painSlider) {
    painSlider.oninput = () => {
      MED_STATE.painLevel = parseInt(painSlider.value, 10);
      renderApp();
    };
  }

  const inpTemp = document.getElementById('inp-temp');
  if (inpTemp) inpTemp.onchange = () => { MED_STATE.temp = inpTemp.value; renderApp(); };

  const inpPulse = document.getElementById('inp-pulse');
  if (inpPulse) inpPulse.onchange = () => { MED_STATE.pulse = inpPulse.value; renderApp(); };

  const inpBp = document.getElementById('inp-bp');
  if (inpBp) inpBp.onchange = () => { MED_STATE.bp = inpBp.value; renderApp(); };

  const inpSpo2 = document.getElementById('inp-spo2');
  if (inpSpo2) inpSpo2.onchange = () => { MED_STATE.spo2 = inpSpo2.value; renderApp(); };

  document.querySelectorAll('[data-day]').forEach(btn => {
    btn.onclick = () => {
      MED_STATE.selectedDay = parseInt(btn.dataset.day, 10);
      MED_STATE.bookingConfirmed = false;
      renderApp();
    };
  });

  document.querySelectorAll('[data-slot]').forEach(btn => {
    btn.onclick = () => {
      MED_STATE.selectedSlot = btn.dataset.slot;
      MED_STATE.bookingConfirmed = false;
      renderApp();
    };
  });

  const confirmBtn = document.getElementById('confirm-booking-btn');
  if (confirmBtn) {
    confirmBtn.onclick = () => {
      const zone = BODY_ZONES.find(z => z.id === MED_STATE.selectedZoneId) || BODY_ZONES[0];
      const triage = calculateTriage();
      const newId = `PT-${107 + MED_STATE.patients.length}`;
      const anamnesisText = MED_STATE.anamnesisTags.length ? ` | Анамнез: ${MED_STATE.anamnesisTags.join(', ')}` : '';
      const commentText = (MED_STATE.patientComment && MED_STATE.patientComment.trim()) ? ` | Комментарий: «${MED_STATE.patientComment.trim()}»` : '';
      MED_STATE.patients.unshift({
        id: newId,
        name: (MED_STATE.patientName && MED_STATE.patientName.trim()) ? MED_STATE.patientName.trim() : "Пациент (Онлайн-запись)",
        time: `${MED_STATE.selectedDay} дек, ${MED_STATE.selectedSlot} • Видеоприём`,
        urgency: triage.level.split(' (')[0],
        badgeClass: triage.badge,
        zone: zone.name,
        complaints: `${MED_STATE.selectedSymptoms.join(', ') || "Профилактический осмотр"}${anamnesisText}${commentText}`,
        vitals: { temp: MED_STATE.temp, pulse: MED_STATE.pulse, bp: MED_STATE.bp, spo2: MED_STATE.spo2, pain: MED_STATE.painLevel },
        files: [...MED_STATE.attachedFiles]
      });
      MED_STATE.activePatientId = newId;
      MED_STATE.bookingConfirmed = true;
      renderApp();
    };
  }

  document.querySelectorAll('[data-patient]').forEach(card => {
    card.onclick = () => {
      MED_STATE.activePatientId = card.dataset.patient;
      renderApp();
    };
  });

  document.querySelectorAll('[data-lab]').forEach(btn => {
    btn.onclick = () => {
      const lab = btn.dataset.lab;
      if (MED_STATE.orderedLabs.includes(lab)) {
        MED_STATE.orderedLabs = MED_STATE.orderedLabs.filter(l => l !== lab);
      } else {
        MED_STATE.orderedLabs.push(lab);
      }
      renderApp();
    };
  });

  const addRxBtn = document.getElementById('add-rx-btn');
  if (addRxBtn) {
    addRxBtn.onclick = () => {
      const input = document.getElementById('new-rx-input');
      if (input && input.value.trim()) {
        MED_STATE.prescriptions.push(input.value.trim());
        renderApp();
      }
    };
  }

  document.querySelectorAll('[data-del-rx]').forEach(btn => {
    btn.onclick = () => {
      MED_STATE.prescriptions.splice(parseInt(btn.dataset.delRx, 10), 1);
      renderApp();
    };
  });

    document.querySelectorAll('[data-icd]').forEach(btn => {
    btn.onclick = () => {
      MED_STATE.selectedIcd = btn.dataset.icd;
      renderApp();
    };
  });

  document.querySelectorAll('[data-preset]').forEach(btn => {
    btn.onclick = () => {
      const text = btn.dataset.preset;
      if (!MED_STATE.prescriptions.includes(text)) {
        MED_STATE.prescriptions.push(text);
        renderApp();
      }
    };
  });

  const completeBtn = document.getElementById('complete-visit-btn');
  if (completeBtn) {
    completeBtn.onclick = () => {
      const pt = MED_STATE.patients.find(p => p.id === MED_STATE.activePatientId);
      if (pt) {
        pt.done = !pt.done;
        renderApp();
      }
    };
  }




  const printBtn = document.getElementById('print-summary-btn');
  if (printBtn) {
    printBtn.onclick = () => window.print();
  }

const attachBtn = document.getElementById('attach-demo-file-btn');
  if (attachBtn) {
    attachBtn.onclick = () => {
      const samples = ["ЭКГ_покоя_04.12.2026.pdf", "УЗИ_скрининг_2026.pdf", "Биохимия_крови.pdf"];
      const nextFile = samples[MED_STATE.attachedFiles.length % samples.length];
      MED_STATE.attachedFiles.push(nextFile);
      renderApp();
    };
  }

}

document.querySelectorAll('.role-btn').forEach(btn => {
  btn.onclick = () => {
    document.querySelectorAll('.role-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    MED_STATE.role = btn.dataset.role;
    renderApp();
  };
});

renderApp();
