(function () {
  'use strict';

  var year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());

  var form = document.getElementById('request-form');
  if (!form) return;
  var errorBox = document.getElementById('form-error');
  var confirmBox = document.getElementById('confirm');
  var summary = document.getElementById('confirm-summary');
  var nameOut = document.getElementById('confirm-name');
  var resetBtn = document.getElementById('confirm-reset');

  function val(id) { return document.getElementById(id).value.trim(); }
  function property() {
    var c = form.querySelector('input[name="property"]:checked');
    return c ? c.value : '';
  }
  function validPhone(v) {
    var digits = v.replace(/\D/g, '');
    return /^[\d\s()+.\-]+$/.test(v) && digits.length >= 10 && digits.length <= 15;
  }

  var fields = [
    { id: 'name', target: 'name', valid: function () { return val('name') !== ''; } },
    { id: 'phone', target: 'phone', valid: function () { return validPhone(val('phone')); } },
    { id: 'property', target: 'property', valid: function () { return property() !== ''; } }
  ];

  function setState(f, ok) {
    var el = document.getElementById(f.target);
    el.classList.toggle('invalid', !ok);
    if (f.id !== 'property') el.setAttribute('aria-invalid', ok ? 'false' : 'true');
    var err = document.getElementById('err-' + f.id);
    if (err) err.hidden = ok;
  }

  function addRow(label, value) {
    if (!value) return;
    var dt = document.createElement('dt');
    dt.textContent = label;
    var dd = document.createElement('dd');
    dd.textContent = value;
    summary.appendChild(dt);
    summary.appendChild(dd);
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var ok = true;
    var firstBad = null;
    fields.forEach(function (f) {
      var valid = f.valid();
      setState(f, valid);
      if (!valid) {
        ok = false;
        if (!firstBad) firstBad = f.id === 'property' ? form.querySelector('input[name="property"]') : document.getElementById(f.id);
      }
    });
    errorBox.hidden = ok;
    if (!ok) { if (firstBad) firstBad.focus(); return; }

    var name = val('name');
    var first = name.split(/\s+/)[0];
    nameOut.textContent = first ? ', ' + first : '';
    summary.textContent = '';
    addRow('Name', name);
    addRow('Phone', val('phone'));
    addRow('Property Type', property());
    addRow('Service Needed', val('service'));
    addRow('Notes', val('notes'));

    form.hidden = true;
    confirmBox.hidden = false;
    confirmBox.focus();
    confirmBox.scrollIntoView({ block: 'center', behavior: 'smooth' });
  });

  function clearIfFixed(e) {
    var id = e.target.id === '' && e.target.name === 'property' ? 'property' : e.target.id;
    var f = fields.filter(function (x) { return x.id === id; })[0];
    if (f && document.getElementById(f.target).classList.contains('invalid') && f.valid()) setState(f, true);
  }
  form.addEventListener('input', clearIfFixed);
  form.addEventListener('change', clearIfFixed);

  resetBtn.addEventListener('click', function () {
    form.reset();
    fields.forEach(function (f) { setState(f, true); });
    errorBox.hidden = true;
    confirmBox.hidden = true;
    form.hidden = false;
    document.getElementById('name').focus();
  });
})();
