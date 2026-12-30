export const enableRuntimeCalculator = (form: HTMLFormElement) => {
  const load = form.querySelector<HTMLInputElement>('[name="watts"]')!;
  const usable = form.querySelector<HTMLInputElement>('[name="usable"]')!;
  const result = form.querySelector<HTMLOutputElement>('output')!;
  const nominalWh = 2560;

  const update = () => {
    if (!load.validity.valid || !usable.validity.valid) {
      result.textContent = 'Enter 1 to 1,680 W and a usable share of 0.1% to 100%.';
      return;
    }

    const usableWh = nominalWh * usable.valueAsNumber / 100;
    const hours = usableWh / load.valueAsNumber;
    result.textContent = `About ${hours.toFixed(1)} hours from ${usableWh.toFixed(0)} Wh at the sockets.`;
  };

  form.addEventListener('input', update);
  form.addEventListener('reset', () => requestAnimationFrame(update));
  form.addEventListener('submit', event => event.preventDefault());
  update();
  form.hidden = false;
};
