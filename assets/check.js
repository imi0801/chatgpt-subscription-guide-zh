(() => {
  const box = document.querySelector('.aid');
  if (!box) return;
  const fields = [...box.querySelectorAll('input')];
  const output = box.querySelector('output');
  function update() {
    if (fields.some(i => !i.value || !i.validity.valid)) {
      output.textContent = '请填写非负金额，最多两位小数。';
      return;
    }
    const [amount, credit, tax] = fields.map(i => Math.round(i.valueAsNumber * 100));
    const total = amount - credit + tax;
    output.textContent = total < 0
      ? '抵扣超过了本次金额和税费的合计。请向原渠道核对，不要把差额视为退款。'
      : '本次应付约 ' + (total / 100).toFixed(2) + '（与输入币种相同）。下次续费日和金额另看确认页。';
  }
  box.addEventListener('input', update);
  update();
  box.hidden = false;
})();
