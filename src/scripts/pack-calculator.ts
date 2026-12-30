export const enablePackCalculator = (form: HTMLFormElement) => {
  const energy = form.querySelector<HTMLInputElement>('[name="energy"]')!;
  const mass = form.querySelector<HTMLInputElement>('[name="mass"]')!;
  const presets = form.querySelectorAll<HTMLButtonElement>('[data-energy]');
  const error = form.querySelector<HTMLElement>('#input-error')!;
  const results = form.querySelector<HTMLElement>('#results')!;
  const zeekrBar = form.querySelector<HTMLElement>('#zeekr-bar')!;
  const teslaBar = form.querySelector<HTMLElement>('#tesla-bar')!;
  const teslaDensity = form.querySelector<HTMLElement>('#tesla-density')!;
  const comparison = form.querySelector<HTMLElement>('#comparison')!;
  const volume = form.querySelector<HTMLElement>('#volume')!;
  const zeekrWhPerKg = 140000 / 727;
  const zeekrWhPerLitre = 140000 / (1.58 * 2.02 * 0.14 * 1000);
  const format = new Intl.NumberFormat('en-GB', { minimumFractionDigits: 1, maximumFractionDigits: 1 });

  const update = () => {
    const valid = energy.validity.valid && mass.validity.valid;
    error.hidden = valid;
    results.hidden = !valid;
    for (const preset of presets) {
      preset.setAttribute('aria-pressed', String(energy.valueAsNumber === Number(preset.dataset.energy)));
    }
    if (!valid) return;

    const wattHours = energy.valueAsNumber * 1000;
    const modelYWhPerKg = wattHours / mass.valueAsNumber;
    const maximum = Math.max(zeekrWhPerKg, modelYWhPerKg);
    zeekrBar.style.width = `${zeekrWhPerKg / maximum * 100}%`;
    teslaBar.style.width = `${modelYWhPerKg / maximum * 100}%`;
    teslaDensity.textContent = `${format.format(modelYWhPerKg)} Wh/kg`;

    const difference = (maximum / Math.min(zeekrWhPerKg, modelYWhPerKg) - 1) * 100;
    const leader = zeekrWhPerKg > modelYWhPerKg ? 'Zeekr' : 'Model Y';
    comparison.textContent = difference < 0.05
      ? 'Both packs store about the same energy per kilogram.'
      : `${leader} stores ${format.format(difference)}% more energy per kilogram.`;
    const litres = format.format(wattHours / zeekrWhPerLitre);
    volume.textContent = `The Model Y would need a pack volume of ${litres} L to match the Zeekr's ${format.format(zeekrWhPerLitre)} Wh/L.`;
  };

  for (const preset of presets) {
    preset.addEventListener('click', () => {
      energy.value = preset.dataset.energy!;
      update();
    });
  }
  form.addEventListener('input', update);
  form.addEventListener('reset', () => requestAnimationFrame(update));
  form.addEventListener('submit', event => event.preventDefault());
  update();
  form.hidden = false;
};
