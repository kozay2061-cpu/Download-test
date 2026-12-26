const esc = t => String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
// link အပြည့်အစုံဆိုရင် ဒီတိုင်းသုံး၊ ID ဆိုရင် Drive link ပြောင်း
const url = (v, make) => v.startsWith('http') ? v : make(v);

function card(b) {
  const cover = b.cover ? url(b.cover, id => 'https://lh3.googleusercontent.com/d/' + id) : '';
  const read = b.file ? url(b.file, id => `https://drive.google.com/file/d/${id}/view?usp=drivesdk`) : '';
  let down = b.download;
  if (down === undefined && b.file && !b.file.startsWith('http'))
    down = 'https://drive.google.com/uc?export=download&id=' + b.file;
  return `<div class="book-card">
    ${cover ? `<img src="${esc(cover)}" alt="${esc(b.title)}" class="book-image" loading="lazy">` : ''}
    <div class="title">${esc(b.title)}</div>
    ${b.author ? `<div class="author">${esc(b.author)}</div>` : ''}
    <div class="button-group">
      ${read ? `<a href="${esc(read)}" target="_blank" class="preview-btn">${esc(b.readText || 'ဖတ်မည်')}</a>` : ''}
      ${down ? `<a href="${esc(down)}" target="_blank" class="download-btn">Download</a>` : ''}
    </div>
  </div>`;
}

document.getElementById('sections').innerHTML = SECTIONS.map(s =>
  (s.name ? `<h2 class="section-title-line">${esc(s.name)}</h2>` : '') +
  `<div class="book-grid">${s.books.map(card).join('')}</div>`
).join('');

function searchBooks() {
    let input = document.getElementById('searchInput').value.toLowerCase();
    let bookCards = document.getElementsByClassName('book-card');

    for (let i = 0; i < bookCards.length; i++) {
        let title = bookCards[i].getElementsByClassName('title')[0].innerText.toLowerCase();
        if (title.includes(input)) {
            bookCards[i].style.display = "flex";
        } else {
            bookCards[i].style.display = "none";
        }
    }
}
