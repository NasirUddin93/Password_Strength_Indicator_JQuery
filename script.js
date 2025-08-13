$(function () {
  const $pw = $('#password');
  const $fill = $('#strengthFill');
  const $text = $('#strengthText');

  const criteria = {
    length: $('#c-length'),
    lower: $('#c-lower'),
    upper: $('#c-upper'),
    number: $('#c-number'),
    special: $('#c-special')
  };

  const re = {
    lower: /[a-z]/,
    upper: /[A-Z]/,
    number: /[0-9]/,
    special: /[^A-Za-z0-9]/
  };

  function evaluate(password) {
    const results = {
      length: password.length >= 8,
      lower: re.lower.test(password),
      upper: re.upper.test(password),
      number: re.number.test(password),
      special: re.special.test(password)
    };

    let score = 0;
    if (results.length) score += (password.length >= 12 ? 2 : 1);
    if (results.lower) score += 1;
    if (results.upper) score += 1;
    if (results.number) score += 1;
    if (results.special) score += 1;

    const percent = Math.min(100, Math.round((score / 6) * 100));
    let label = 'Weak', stateClass = 'state-weak';

    if (score <= 2) { label = 'Weak'; stateClass = 'state-weak'; }
    else if (score <= 4) { label = 'Medium'; stateClass = 'state-medium'; }
    else { label = 'Strong'; stateClass = 'state-strong'; }

    return { results, percent, label, stateClass };
  }

  function updateUI(password) {
    if (password.length === 0) {
      $fill.css({ width: '0%' }).removeClass('state-weak state-medium state-strong');
      $text.text('—');
      Object.values(criteria).forEach($el => $el.removeClass('ok').addClass('no'));
      return;
    }

    const { results, percent, label, stateClass } = evaluate(password);

    $fill.css({ width: percent + '%' })
      .removeClass('state-weak state-medium state-strong')
      .addClass(stateClass);

    $text.text(label + ' (' + percent + '%)');

    criteria.length.toggleClass('ok', results.length).toggleClass('no', !results.length);
    criteria.lower.toggleClass('ok', results.lower).toggleClass('no', !results.lower);
    criteria.upper.toggleClass('ok', results.upper).toggleClass('no', !results.upper);
    criteria.number.toggleClass('ok', results.number).toggleClass('no', !results.number);
    criteria.special.toggleClass('ok', results.special).toggleClass('no', !results.special);
  }

  $pw.on('input', function () {
    updateUI($(this).val());
  });

  updateUI($pw.val());
});
