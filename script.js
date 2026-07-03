const fields = ['role','task','audience','platform','style','restrictions','goal'];
  const placeholders = {
    role:'роль',
    task:'задача',
    audience:'аудитория',
    platform:'площадка',
    style:'стиль',
    restrictions:'ограничения',
    goal:'цель'
  };

  function esc(str){
    return str.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
  }

  function span(id){
    const el = document.getElementById(id);
    const val = el.value.trim();
    if(val){
      return `<span class="fill">${esc(val)}</span>`;
    }
    return `<span class="empty">[${placeholders[id]}]</span>`;
  }

  function updatePrompt(){
    const html =
      `Ты ${span('role')}. Создай ${span('task')} для ${span('audience')}. `+
      `Площадка: ${span('platform')}. Стиль: ${span('style')}. `+
      `Ограничения: ${span('restrictions')}. Цель: ${span('goal')}. `+
      `Сделай результат понятным, структурным и практичным.`;
    document.getElementById('promptOutput').innerHTML = html;
  }

  function plainPrompt(){
    const get = id => document.getElementById(id).value.trim() || `[${placeholders[id]}]`;
    return `Ты ${get('role')}. Создай ${get('task')} для ${get('audience')}. `+
      `Площадка: ${get('platform')}. Стиль: ${get('style')}. `+
      `Ограничения: ${get('restrictions')}. Цель: ${get('goal')}. `+
      `Сделай результат понятным, структурным и практичным.`;
  }

  fields.forEach(id=>{
    document.getElementById(id).addEventListener('input', updatePrompt);
  });

  function copyPrompt(){
    const text = plainPrompt();
    navigator.clipboard.writeText(text).then(()=>{
      const btn = document.getElementById('copyBtn');
      const old = btn.textContent;
      btn.textContent = 'Скопировано ✓';
      btn.classList.add('copied');
      setTimeout(()=>{ btn.textContent = old; btn.classList.remove('copied'); }, 1800);
    });
  }

  updatePrompt();

  /* ---------- RIGHT chain reveal animation ---------- */
  (function(){
    const chain = document.getElementById('rightChain');
    if(!chain) return;
    const cards = Array.from(chain.querySelectorAll('.right-card'));
    const arrows = Array.from(chain.querySelectorAll('.right-arrow-v'));
    let played = false;

    function playSequence(){
      if(played) return;
      played = true;
      const stepDelay = 220; // ms между элементами
      let t = 0;
      cards.forEach((card, i)=>{
        setTimeout(()=>{ card.classList.add('show'); }, t);
        if(i === cards.length - 1){
          // финальная карточка "загорается" чуть позже
          setTimeout(()=>{ card.classList.add('lit'); }, t + 350);
        }
        t += stepDelay;
        if(arrows[i]){
          setTimeout(()=>{ arrows[i].classList.add('show'); }, t);
          t += stepDelay * 0.4;
        }
      });
    }

    const observer = new IntersectionObserver((entries)=>{
      entries.forEach(entry=>{
        if(entry.isIntersecting){
          playSequence();
          observer.disconnect();
        }
      });
    }, { threshold: 0.25 });

    observer.observe(chain);
  })();
