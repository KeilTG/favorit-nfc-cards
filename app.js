const people = {
  cheprasov: {name:'Чепрасов Виталий Александрович',surname:'Чепрасов',given:'Виталий',patronymic:'Александрович',role:'Генеральный директор',description:'Определяет стратегию компании, отвечает за её развитие и сотрудничество с ключевыми партнёрами.',mobile:'+79037903276',display:'+7 (903) 790-32-76',email:'cheprasov.va@favorit-expert.ru',initials:'ВЧ'},
  gartman: {name:'Гартман Алексей',surname:'Гартман',given:'Алексей',patronymic:'',role:'Исполнительный директор',description:'Руководит ежедневной работой компании, координирует команды и отвечает за выполнение проектов в срок.',mobile:'+79269191600',display:'+7 (926) 919-16-00',email:'gartman@favorit-expert.ru',initials:'АГ',showServices:true}
};
const portraits = {
  cheprasov: {src:'assets/cheprasov.jpg', width:488, height:800},
  gartman: {src:'assets/gartman.jpg', width:480, height:640},
};
const arrow = '<span class="icon-arrow" aria-hidden="true"></span>';
const downArrow = '<span class="icon-arrow icon-arrow--down" aria-hidden="true"></span>';
const p=people[document.body.dataset.person];
if(p){
document.title=p.name+' — Фаворит';
document.querySelector('meta[name="description"]').content=p.name+'. '+p.role+' ООО «Фаворит». Оценка, экспертиза, консультации. Контакты и электронная визитка.';
const servicesSection = `<section class="section"><p class="eyebrow">Направления работы</p><h2>С чем вы можете<br>обратиться</h2><p class="intro">Свяжитесь со мной, чтобы обсудить вашу задачу, уточнить необходимые документы и порядок работы.</p><div class="services"><article class="service"><span class="number">01</span><div><h3>Оценка</h3><p>Обсудить объект оценки, цель обращения и необходимые материалы.</p></div></article><article class="service"><span class="number">02</span><div><h3>Независимая экспертиза</h3><p>Уточнить вопросы для исследования и возможность проведения экспертизы.</p></div></article><article class="service"><span class="number">03</span><div><h3>Консультации</h3><p>Рассказать о ситуации и обсудить дальнейшие шаги со специалистом.</p></div></article></div></section>`;
document.querySelector('#app').innerHTML=`<main class="page"><header><a class="brand" href="https://favorit-expert.ru/" aria-label="Сайт компании Фаворит"><small>ЭКСПЕРТНОЕ БЮРО</small>ФАВОРИТ</a><span>МОСКВА · ЛИЧНЫЕ КОНТАКТЫ</span></header><section class="hero"><div class="monogram" aria-hidden="true">${p.initials}</div><p class="eyebrow">Электронная визитка / ООО «Фаворит»</p><h1><span>${p.given}${p.patronymic?' '+p.patronymic:''}</span><span>${p.surname}</span></h1><p class="role">${p.role}</p><p class="bio">${p.description}</p><p class="company">Оценка. Экспертиза. Консультации.</p><div class="profile-contacts"><a href="tel:${p.mobile}">${p.display}</a><a href="mailto:${p.email}">${p.email}</a></div><div class="actions"><a class="button" href="#contacts">Связаться${arrow}</a><a class="button light" href="tel:${p.mobile}">Позвонить мне${arrow}</a><a class="button light" href="mailto:${p.email}">Написать на почту${arrow}</a></div><div><button class="save" type="button" data-save>${downArrow}Сохранить контакт</button></div></section><div class="specialties"><span>Независимый взгляд</span><span>Внимание к деталям</span><span>Личный контакт</span></div><section class="section about"><p class="eyebrow">Опыт, которому доверяют</p><h2>О компании</h2><p class="about-lead">«Фаворит» — компания по независимой экспертизе и оценке.</p><p class="intro">Мы проводим автоэкспертизу, оцениваем ущерб после ДТП, определяем рыночную стоимость автомобилей, недвижимости и бизнеса. Работаем с частными клиентами, организациями и страховыми компаниями.</p><div class="facts"><a class="fact" href="https://favorit-expert.ru/Коммерческое_предложение_Фаворит.pdf#page=1"><strong>С 2003 года</strong><span>работаем в сфере экспертизы и оценки</span><small>О компании${arrow}</small></a><a class="fact" href="https://favorit-expert.ru/Коммерческое_предложение_Фаворит.pdf#page=1"><strong>82 города</strong><span>78 регионов присутствия в России</span><small>География работы${arrow}</small></a><a class="fact" href="https://favorit-expert.ru/nashi-preimushchestva/"><strong>Квалификация</strong><span>Эксперты-техники компании включены в государственный реестр Минюста России</span><small>О специалистах${arrow}</small></a></div><a class="button light" href="https://favorit-expert.ru/">Перейти на сайт компании${arrow}</a></section>${p.showServices ? servicesSection : ''}<section class="section contact" id="contacts"><p class="eyebrow">Будем на связи</p><div class="contactgrid"><div><h2>Личный контакт.<br>Прямой диалог.</h2><p class="intro">Выберите удобный способ связи. Контакт можно сохранить в адресную книгу телефона.</p><div class="address"><strong>ООО «Фаворит»</strong>115230, г. Москва,<br>Варшавское шоссе, д. 42</div><button class="button" type="button" data-save>${downArrow}Добавить в контакты</button></div><div class="contactlinks"><a class="contactlink" href="tel:${p.mobile}"><div><small>Мобильный телефон</small><b>${p.display}</b></div>${arrow}</a><a class="contactlink" href="tel:+74959690801"><div><small>Телефон офиса</small><b>+7 (495) 969-08-01</b></div>${arrow}</a><a class="contactlink" href="mailto:${p.email}"><div><small>Электронная почта</small><b>${p.email}</b></div>${arrow}</a><a class="contactlink" href="https://favorit-expert.ru/"><div><small>Сайт компании</small><b>favorit-expert.ru</b></div>${arrow}</a></div></div></section><footer><span>Экспертное бюро «Фаворит»</span><span>${p.name} · ${p.role}</span></footer></main>`;
const portraitAsset = portraits[document.body.dataset.person];
if (portraitAsset) {
  const hero = document.querySelector('.hero');
  const content = document.createElement('div');
  content.className = 'hero-content';
  while (hero.firstChild) content.appendChild(hero.firstChild);
  const portrait = document.createElement('figure');
  portrait.className = 'portrait';
  const photo = document.createElement('img');
  photo.src = portraitAsset.src;
  photo.alt = [p.given, p.patronymic, p.surname].filter(Boolean).join(' ');
  photo.width = portraitAsset.width;
  photo.height = portraitAsset.height;
  photo.fetchPriority = 'high';
  portrait.appendChild(photo);
  hero.classList.add('hero--portrait');
  hero.append(content, portrait);
}
document.querySelectorAll('[data-save]').forEach(button=>button.addEventListener('click',()=>{
const content=['BEGIN:VCARD','VERSION:3.0',`N:${p.surname};${p.given};${p.patronymic};;`,`FN:${p.name}`,'ORG:ООО «Фаворит»',`TITLE:${p.role}`,`TEL;TYPE=CELL:${p.mobile}`,'TEL;TYPE=WORK:+74959690801',`EMAIL;TYPE=WORK:${p.email}`,'URL:https://favorit-expert.ru/','ADR;TYPE=WORK:;;Варшавское шоссе\\, д. 42;Москва;;115230;Россия','END:VCARD',''].join('\r\n');
const url=URL.createObjectURL(new Blob([content],{type:'text/vcard;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download=document.body.dataset.person+'.vcf';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);
}));
}
