// Забираем данные у Go API и рисуем список
fetch('/api/items')
  .then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
  .then(items => {
    const ul = document.getElementById('items');
    ul.innerHTML = '';
    items.forEach(it => {
      const li = document.createElement('li');
      li.textContent = it.id + '. ' + it.name;
      ul.appendChild(li);
    });
    document.getElementById('count').textContent = 'Всего: ' + items.length;
  })
  .catch(e => {
    document.getElementById('items').innerHTML = '<li>Ошибка загрузки: ' + e.message + '</li>';
  });
