/* Данные, которые нужно заменить своими: врачи и прайс (ru / en) */
window.CLINIC = {
  doctors: [
    { initials: 'ИФ', name: { ru: 'Имя Фамилия', en: 'Full Name' }, role: { ru: 'Офтальмолог', en: 'Ophthalmologist' }, exp: { ru: 'стаж: укажите', en: 'experience: add' } },
    { initials: 'ИФ', name: { ru: 'Имя Фамилия', en: 'Full Name' }, role: { ru: 'ЛОР-врач', en: 'ENT specialist' }, exp: { ru: 'стаж: укажите', en: 'experience: add' } },
    { initials: 'ИФ', name: { ru: 'Имя Фамилия', en: 'Full Name' }, role: { ru: 'Стоматолог', en: 'Dentist' }, exp: { ru: 'стаж: укажите', en: 'experience: add' } }
  ],
  prices: [
    { name: { ru: 'Комплексное обследование «Здоровый старт»', en: 'Full check-up “Healthy Start”' }, price: { ru: '000 000 сум', en: '000 000 UZS' }, sale: '−20%' },
    { name: { ru: 'Консультация специалиста', en: 'Specialist consultation' }, price: { ru: '000 000 сум', en: '000 000 UZS' } },
    { name: { ru: 'Профессиональная гигиена полости рта', en: 'Professional dental hygiene' }, price: { ru: '000 000 сум', en: '000 000 UZS' } },
    { name: { ru: 'Семейная запись: двое и более', en: 'Family booking: two or more people' }, price: { ru: '000 000 сум', en: '000 000 UZS' }, sale: '−10%' },
    { name: { ru: 'КТ-диагностика', en: 'CT imaging' }, price: { ru: '000 000 сум', en: '000 000 UZS' } }
  ],
  // Дата отсчёта: год, месяц (0 = январь), день
  newYear: [2027, 0, 1]
};
