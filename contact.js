// The contact form has no backend: once the browser's own validation passes,
// open the visitor's mail app with a pre-filled message.
// (A plain action="mailto:" form garbles umlauts and "&", hence this script.)
document.querySelector('form.contact').addEventListener('submit', function (e) {
  e.preventDefault();
  var f = e.target.elements;
  var name = f.name.value.trim();
  var body = f.message.value.trim() + '\n\n' + name + '\n' + f.email.value.trim();
  window.location.href = 'mailto:' + e.target.dataset.mailto +
    '?subject=' + encodeURIComponent('Kontaktanfrage von ' + name) +
    '&body=' + encodeURIComponent(body);
});
