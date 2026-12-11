function attachRoomPicker(root) {
  const options = root.querySelector('.drone-room-options ul');
  const tabs = [...options.querySelectorAll('a')];
  const panels = [...root.querySelectorAll('.drone-room-panel')];
  const verticalLayout = matchMedia('(min-width: 900px)');

  function select(index, focus = false) {
    for (const [position, tab] of tabs.entries()) {
      const active = position === index;
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
      panels[position].hidden = !active;
    }

    if (focus) tabs[index].focus();
  }

  options.setAttribute('role', 'tablist');
  options.setAttribute('aria-labelledby', 'rooms-title');
  function syncOrientation() {
    options.setAttribute('aria-orientation', verticalLayout.matches ? 'vertical' : 'horizontal');
  }
  syncOrientation();
  verticalLayout.addEventListener('change', syncOrientation);

  for (const [index, tab] of tabs.entries()) {
    const panel = panels[index];
    tab.parentElement.setAttribute('role', 'presentation');
    tab.setAttribute('role', 'tab');
    tab.setAttribute('aria-controls', panel.id);
    panel.setAttribute('role', 'tabpanel');
    panel.setAttribute('aria-labelledby', tab.id);
    panel.tabIndex = 0;

    tab.addEventListener('click', event => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      select(index);
    });

    tab.addEventListener('keydown', event => {
      const previous = (index + tabs.length - 1) % tabs.length;
      const next = (index + 1) % tabs.length;
      const destination = {
        ArrowLeft: previous,
        ArrowRight: next,
        Home: 0,
        End: tabs.length - 1,
      };
      if (verticalLayout.matches) {
        destination.ArrowUp = previous;
        destination.ArrowDown = next;
      }

      if (event.key === ' ') {
        event.preventDefault();
        select(index);
      } else if (Object.hasOwn(destination, event.key)) {
        event.preventDefault();
        select(destination[event.key], true);
      }
    });
  }

  select(0);
}

for (const picker of document.querySelectorAll('[data-drone-room-picker]')) attachRoomPicker(picker);
