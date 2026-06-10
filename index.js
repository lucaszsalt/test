const ActivityType = {
    Video: 'video',
    Reading: 'reading',
    Plugin: 'plugin',
    Assin: 'Assin',
}

function getClasses() {
  const itens = document.querySelectorAll('a.css-kuer90');
  const result = {
    finished: [],
    pending: []
  };

  itens.forEach(item => {
    const title = item.querySelector('.css-u7fh1q')?.innerText?.trim();
    const meta = item.querySelector('.css-1rhvk9j');
    let type = '';
    if (meta) type = meta.childNodes[0]?.textContent?.trim();

    const duration = meta?.querySelector('span[aria-hidden="true"]')?.innerText?.trim();
    const finished =
      item.querySelector('[data-testid="learn-item-success-icon"]') !== null ||
      item.getAttribute('aria-label')?.includes('Concluído');

    const aula = {
      title,
      type,
      duration,
      finished
    };

    if (finished) result.finished.push(aula);
    else result.pending.push(aula);
  });

  return result;
}

function resolveReadingType(data) {
    data = data.filter(())
}