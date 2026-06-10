const ActivityType = {
    Video: 'video',
    Reading: 'reading',
    Plugin: 'plugin',
    Task: 'task',
    TashWithGrade: 'task_grade'
};

function getActivityType(rawType) {
    // ['Vídeo', 'Leitura', 'Plugin que não vale nota', 'Praticar tarefa', 'Tarefa valendo nota']
    switch (rawType.toLowerCase()) {
        case 'vídeo':
            return ActivityType.Video;
        case 'leitura':
            return ActivityType.Reading;
        case 'plugin que não vale nota':
            return ActivityType.Plugin;
        case 'praticar tarefa':
            return ActivityType.Task;
        case 'tarefa valendo nota':
            return ActivityType.TashWithGrade;
        default:
            return null;
    }
}

const itens = document.querySelectorAll('a.css-kuer90');
const activities = {
    finished: [],
    pending: []
};

itens.forEach((item, index) => {
    const title = item.querySelector('.css-u7fh1q')?.innerText?.trim();
    const meta = item.querySelector('.css-1rhvk9j');
    let type = '';
    if (meta) type = getActivityType(meta.childNodes[0]?.textContent?.trim());

    const duration = meta?.querySelector('span[aria-hidden="true"]')?.innerText?.trim();
    const finished =
        item.querySelector('[data-testid="learn-item-success-icon"]') !== null ||
        item.getAttribute('aria-label')?.includes('Concluído');
    const activity = {
        id: index,
        url: item.href,
        title,
        type,
        duration,
        finished
    };

    if (finished) activities.finished.push(activity);
    else activities.pending.push(activity);
});

function resolveReadingType(id) {
    console.info("[solver] Resolving reading:", id);

    const activity = activities.pending.find(
        (a) => a.id === id && a.type === ActivityType.Reading
    );

    if (!activity) {
        console.info("[solver] Not found:", id);
        return false;
    }

    const win = window.open(activity.url, '_blank');

    const timer = setInterval(() => {
        try {
            if (!win || win.closed) {
                clearInterval(timer);
                return;
            }

            // espera carregar
            if (win.document.readyState === 'complete') {
                console.info("[solver] Page loaded, scrolling...");

                let count = 0;

                const scrollInterval = setInterval(() => {
                    win.scrollTo(0, win.document.body.scrollHeight);
                    count++;

                    if (count >= 2) {
                        clearInterval(scrollInterval);
                        console.info("[solver] Finished reading:", activity.title);
                    }
                }, 800);

                clearInterval(timer);
            }
        } catch (err) {
            console.error("[solver] Unable to solve reading actvity with ID %d:", id, err);
        }
    }, 1000);
}
