const key = 'taino-demo-v4';
const uid = () => crypto.randomUUID();
const date = days => new Date(Date.now() + days * 86400000).toISOString();
const url = code => 'https://t.me/tainosantabot?startapp=room_' + code;
const wish = (title, icon) => ({id:uid(),title,icon,type:'TEXT'});
const sample = () => [wish('Беспроводные наушники','🎧'),wish('Интересная книга','📖'),wish('Ароматическая свеча','🕯️')];
const seedRoom = (id, code, extra={}) => ({id,code,inviteLink:url(code),title:'Зимний обмен',theme:'newyear',phase:'REGISTRATION',secrecyMode:'SECRET',visibility:'PRIVATE',adminMode:'ADMIN_PARTICIPATES',registrationEndsAt:date(.26),deliveryAt:date(12),budgetMin:100,budgetMax:100,currency:'BYN',myRole:'OWNER',participates:true,hasAdminTab:true,canTune:true,memberCount:5,...extra});
const guest = {myRole:'MEMBER',hasAdminTab:false,canTune:false};
const fresh = () => ({
  rooms:[seedRoom('winter','8F3KD2'),seedRoom('birthday','KATYA7',{...guest,title:'День рождения',theme:'birthday',phase:'DRAW_DONE',drawLocked:true,budgetMin:50,budgetMax:50,memberCount:4}),seedRoom('autumn','MAPLE9',{...guest,title:'Осенний обмен',theme:'autumn',phase:'FINISHED',archived:true,drawLocked:true,deliveryAt:date(-12)})],
  publicRooms:[seedRoom('office','OFFICE',{...guest,title:'Офисный обмен',theme:'casual',visibility:'PUBLIC',secrecyMode:'OPEN',memberCount:7}),seedRoom('friends','PARTY5',{...guest,title:'Обмен с друзьями',theme:'birthday',visibility:'PUBLIC',memberCount:3})],
  lists:[{id:'some-day',title:'Хочу себе',shareToken:'some-day',items:sample()}], wishes:{winter:sample()}, forms:{}, assignments:{}, people:{}, images:{}, requests:{}, chats:{},
});
let db;
try {db=JSON.parse(localStorage.getItem(key)) || fresh();} catch {db=fresh();}
const save = () => localStorage.setItem(key,JSON.stringify(db));
const fail = message => {throw new Error(message);};
const room = id => db.rooms.find(x=>x.id===id) || fail('Комната недоступна.');
const canEdit = id => !room(id).drawLocked || (db.requests[id]||[]).some(x=>x.status==='APPROVED' && x.until>Date.now());
const detail = r => ({room:r,me:{memberId:'me',participates:r.participates,formLocked:r.drawLocked,canEdit:canEdit(r.id)}});
const list = id => db.lists.find(x=>x.id===id) || fail('Список недоступен.');
const view = l => ({...l,itemCount:l.items.length,webShareUrl:location.origin+'/shared/'+l.shareToken+'?demo=1'});
const who = (id,member) => member ? id+'/'+member : id;
const items = (id,inRoom,member) => inRoom ? (db.wishes[who(id,member)] ||= []) : list(id).items;
const themePalette = {
  newyear:['ny-hvoya', 'ny-iskra', 'ny-klyukva', 'ny-iney', 'ny-kakao', 'ny-polnoch', 'ny-zarya', 'ny-sever', 'ny-sneg', 'ny-sliva', 'ny-yantar', 'ny-biryuza', 'ny-bagrec', 'ny-laym', 'ny-indigo', 'ny-korall', 'ny-slanec', 'ny-zoloto', 'ny-fiolet', 'ny-myata', 'ny-moroshka', 'ny-glintveyn', 'ny-el', 'ny-sosulka', 'ny-varezhka', 'ny-imbir', 'ny-korica', 'ny-mandarin', 'ny-shampanskoe', 'ny-pudra', 'ny-polyarnaya', 'ny-zvezdnyy', 'ny-salyut', 'ny-mishura', 'ny-karamel', 'ny-kedr', 'ny-ryabina', 'ny-vishnya', 'ny-granat', 'ny-lavanda', 'ny-oblako', 'ny-led', 'ny-ugol', 'ny-pepel', 'ny-med', 'ny-bronza', 'ny-sapfir', 'ny-izumrud', 'ny-rubin', 'ny-topaz', 'ny-zhemchug', 'ny-marmelad', 'ny-pryanik', 'ny-vanil', 'ny-shokolad', 'ny-slivki', 'ny-snegir', 'ny-olen', 'ny-hrustal', 'ny-perlamutr', 'ny-akvamarin', 'ny-malahit', 'ny-opal', 'ny-ametist', 'ny-vasilek', 'ny-okean', 'ny-polyana', 'ny-zakat', 'ny-rassvet', 'ny-polnolunie', 'ny-siyanie', 'ny-metel', 'ny-vyuga', 'ny-girlyanda', 'ny-svecha', 'ny-ogonek', 'ny-kolokolchik', 'ny-sharik', 'ny-moroz', 'ny-steklo', 'ny-noyabr', 'ny-dekabr', 'ny-kanun', 'ny-kuranty', 'ny-elka', 'ny-shishka', 'ny-hvoynyy', 'ny-vatrushka', 'ny-beze', 'ny-kashtan', 'ny-funduk', 'ny-mindal', 'ny-glyase', 'ny-kakaopyl', 'ny-snezhnaya', 'ny-ledyanaya', 'ny-teplaya', 'ny-severnaya', 'ny-polyarka', 'ny-zimnik'],
  autumn:['au-tykva', 'au-moh', 'au-ryabina', 'au-med', 'au-vinograd', 'au-pesok', 'au-oliva', 'au-tuman', 'au-kashtan', 'au-dym', 'au-yantar', 'au-biryuza', 'au-bagrec', 'au-laym', 'au-indigo', 'au-korall', 'au-slanec', 'au-zoloto', 'au-fiolet', 'au-myata', 'au-klen', 'au-zhelud', 'au-listva', 'au-izmoroz', 'au-grib', 'au-boloto', 'au-glina', 'au-rzhavchina', 'au-ohra', 'au-siena', 'au-terrakota', 'au-korica', 'au-muskat', 'au-gvozdika', 'au-shipovnik', 'au-brusnika', 'au-klyukva', 'au-ezhevika', 'au-chernika', 'au-sliva', 'au-buryy', 'au-ryzhiy', 'au-mednyy', 'au-bronzovyy', 'au-olovyannyy', 'au-sedoy', 'au-paporotnik', 'au-hvoya', 'au-piniya', 'au-kedr', 'au-dub', 'au-bereza', 'au-iva', 'au-osina', 'au-veresk', 'au-lavanda', 'au-shalfey', 'au-chabrec', 'au-rozmarin', 'au-lavrovyy', 'au-tykvennyy', 'au-karamel', 'au-patoka', 'au-klenovyy', 'au-greckiy', 'au-funduk', 'au-zheludevyy', 'au-kashtanovyy', 'au-orehovyy', 'au-kofeynyy', 'au-kakao', 'au-espresso', 'au-latte', 'au-kapuchino', 'au-tryufel', 'au-shokolad', 'au-iriskovyy', 'au-vafelnyy', 'au-medovyy', 'au-pryanyy', 'au-zakatnyy', 'au-rassvetnyy', 'au-sumerechnyy', 'au-poldnevnyy', 'au-osenniy', 'au-noyabrskiy', 'au-oktyabrskiy', 'au-sentyabrskiy', 'au-bagryanyy', 'au-purpurnyy', 'au-rubinovyy', 'au-granatovyy', 'au-vishnevyy', 'au-bordovyy', 'au-malinovyy', 'au-alyy', 'au-oranzhevyy', 'au-mandarinovyy', 'au-persikovyy', 'au-abrikosovyy'],
  birthday:['bd-limon', 'bd-nebo', 'bd-korall', 'bd-myata', 'bd-fuksiya', 'bd-chernila', 'bd-persik', 'bd-laym', 'bd-sahar', 'bd-siren', 'bd-yantar', 'bd-biryuza', 'bd-bagrec', 'bd-les', 'bd-indigo', 'bd-oranzh', 'bd-slanec', 'bd-zoloto', 'bd-fiolet', 'bd-cian', 'bd-sharik', 'bd-konfetti', 'bd-bant', 'bd-tort', 'bd-krem', 'bd-beze', 'bd-marshmellou', 'bd-zhele', 'bd-marmelad', 'bd-ledenec', 'bd-vanil', 'bd-karamel', 'bd-shokolad', 'bd-klubnika', 'bd-malina', 'bd-chernika', 'bd-vishnya', 'bd-arbuz', 'bd-dynya', 'bd-ananas', 'bd-kivi', 'bd-mango', 'bd-papayya', 'bd-kokos', 'bd-banan', 'bd-greypfrut', 'bd-laymovyy', 'bd-myatnyy', 'bd-mentol', 'bd-evkalipt', 'bd-roza', 'bd-pion', 'bd-tyulpan', 'bd-narciss', 'bd-orhideya', 'bd-iris', 'bd-fialka', 'bd-vasilek', 'bd-nezabudka', 'bd-gortenziya', 'bd-shampanskoe', 'bd-igristoe', 'bd-pudra', 'bd-blestki', 'bd-glitter', 'bd-raduga', 'bd-neon', 'bd-plazma', 'bd-kometa', 'bd-salyut', 'bd-svecha', 'bd-ogonek', 'bd-iskorka', 'bd-zvezdochka', 'bd-luna', 'bd-solnce', 'bd-rassvet', 'bd-zakat', 'bd-oblako', 'bd-vata', 'bd-zefir', 'bd-plombir', 'bd-tiramisu', 'bd-ekler', 'bd-ponchik', 'bd-kapkeyk', 'bd-makaron', 'bd-praline', 'bd-tryufel', 'bd-funduk', 'bd-ametist', 'bd-sapfir', 'bd-izumrud', 'bd-rubin', 'bd-topaz', 'bd-opal', 'bd-zhemchug', 'bd-perlamutr', 'bd-hrustal', 'bd-almaz'],
  casual:['cs-list', 'cs-yagoda', 'cs-nebo', 'cs-pesok', 'cs-chernila', 'cs-myata', 'cs-persik', 'cs-siren', 'cs-krem', 'cs-tuman', 'cs-yantar', 'cs-biryuza', 'cs-bagrec', 'cs-laym', 'cs-indigo', 'cs-korall', 'cs-slanec', 'cs-zoloto', 'cs-fiolet', 'cs-cian', 'cs-kamen', 'cs-galka', 'cs-rakushka', 'cs-more', 'cs-briz', 'cs-volna', 'cs-pena', 'cs-dyuna', 'cs-tropinka', 'cs-polyana', 'cs-lug', 'cs-pole', 'cs-roscha', 'cs-sad', 'cs-ogorod', 'cs-teplica', 'cs-balkon', 'cs-okno', 'cs-podokonnik', 'cs-shtora', 'cs-len', 'cs-hlopok', 'cs-sherst', 'cs-shelk', 'cs-barhat', 'cs-zamsha', 'cs-kozha', 'cs-bumaga', 'cs-karton', 'cs-mel', 'cs-ugol', 'cs-grafit', 'cs-sepiya', 'cs-ohra', 'cs-umbra', 'cs-siena', 'cs-kinovar', 'cs-lazur', 'cs-ultramarin', 'cs-kobalt', 'cs-hrom', 'cs-med', 'cs-bronza', 'cs-latun', 'cs-olovo', 'cs-stal', 'cs-chugun', 'cs-alyuminiy', 'cs-titan', 'cs-nikel', 'cs-mhi', 'cs-paporotnik', 'cs-hvosch', 'cs-iva', 'cs-bereza', 'cs-osina', 'cs-yasen', 'cs-klen', 'cs-dub', 'cs-buk', 'cs-chay', 'cs-kofe', 'cs-kakao', 'cs-moloko', 'cs-slivki', 'cs-med2', 'cs-varene', 'cs-sirop', 'cs-sok', 'cs-limonad', 'cs-rassvet', 'cs-polden', 'cs-sumerki', 'cs-polnoch', 'cs-rassvetnyy', 'cs-dnevnoy', 'cs-vecherniy', 'cs-nochnoy', 'cs-tihiy', 'cs-spokoynyy'],
};

const pickDemoColors = (theme, count) => {
  const palette = [...(themePalette[theme] || themePalette.newyear)];
  for (let i = palette.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [palette[i], palette[j]] = [palette[j], palette[i]];
  }
  const out = [];
  for (let i = 0; i < count; i++) {
    out.push(i < palette.length ? palette[i] : `x-h${(i * 137) % 360}-${i}`);
  }
  return out;
};
const people = id => {
  if (db.people[id]) {
    // ensure uniqueness if legacy demo data had duplicates
    const seen = new Set();
    let dirty = false;
    const theme = room(id).theme;
    const spare = pickDemoColors(theme, 100).filter(c => !db.people[id].some(p => p.colorCode === c));
    for (const person of db.people[id]) {
      if (!person.participates) continue;
      if (!person.colorCode || seen.has(person.colorCode)) {
        person.colorCode = spare.shift() || `x-h${(seen.size * 137) % 360}-${person.memberId}`;
        dirty = true;
      }
      seen.add(person.colorCode);
    }
    if (dirty) save();
    return db.people[id];
  }
  const r = room(id);
  const colors = pickDemoColors(r.theme, r.memberCount);
  return db.people[id] = Array.from({length:r.memberCount},(_,i)=>({memberId:i?'person-'+i:'me',displayName:['Фита','Аня','Дима','Катя','Саша'][i]||'Участник '+(i+1),username:['liifert','anya','dima','katya','sasha'][i],role:i?'MEMBER':r.myRole,colorCode:colors[i],participates:i?true:r.participates,status:'ACTIVE'}));
};
const assignment = id => {
  const r=room(id);
  if(r.phase==='REGISTRATION' || !r.participates) return {available:false};
  const others = people(id).filter(x=>x.memberId!=='me'&&x.participates);
  const colorCode = others[0]?.colorCode || pickDemoColors(r.theme,1)[0];
  return db.assignments[id] ||= {...r,available:true,colorCode,note:r.secrecyMode==='OPEN'?'Люблю тёплые оттенки.':null,wishlist:[{...wish('Плёночный фотоаппарат','📷'),claimable:true},{...wish('Книга в жанре фэнтези','📖'),claimable:true},{...wish('Ароматическая свеча','🕯️'),claimable:true,claimedByOther:true}]};
};
function mode(r) {
  return {...r,participates:r.adminMode!=='ADMIN_NOT_PARTICIPATES',hasAdminTab:r.adminMode!=='ADMIN_AS_USER'};
}
function copy(entries,id) {
  if(!canEdit(id)) fail('Вишлист закрыт для изменений.');
  const dest=items(id,true); let copied=0;
  for(const x of [...entries]) if(!dest.some(y=>x.title===y.title && x.url===y.url)){dest.push({...x,id:uid()});copied++;}
  save(); return {copied,skipped:entries.length-copied};
}
export const demo = {
  login:()=>({firstName:'Фита',username:'liifert'}),
  track:()=>null,
  rooms:archived=>db.rooms.filter(r=>Boolean(r.archived)===Boolean(archived)),
  publicRooms:q=>db.publicRooms.filter(r=>r.title.toLowerCase().includes(q.toLowerCase())&&!db.rooms.some(x=>x.id===r.id)),
  room:id=>detail(room(id)),
  createRoom:data=>{const r=mode(seedRoom(uid(),uid().slice(0,6).toUpperCase(),{...data,memberCount:1}));db.rooms.unshift(r);save();return detail(r);},
  updateRoom:(id,data)=>{const r=room(id);Object.assign(r,mode({...r,...data}));if(db.people[id]) db.people[id].find(x=>x.memberId==='me').participates=r.participates;save();return detail(r);},
  join:({code,roomId})=>{const match=r=>r.id===roomId||r.code===code;const existing=db.rooms.find(match);if(existing)return detail(existing);const candidate=db.publicRooms.find(match)||fail('Комната не найдена. Проверь код.');const r={...candidate,memberCount:candidate.memberCount+1};db.rooms.unshift(r);save();return detail(r);},
  leave:id=>{db.rooms=db.rooms.filter(x=>x.id!==id);save();},
  deleteRoom:id=>demo.leave(id),
  assignment,
  claim:(id,itemId,on)=>{const x=assignment(id).wishlist.find(x=>x.id===itemId);if(!x?.claimable||x.claimedByOther)fail('Это желание уже выбрали.');x.claimedByMe=on;save();},
  draw:(id,redraw)=>{if(people(id).filter(x=>x.participates).length<3)fail('Нужно минимум 3 участника.');Object.assign(room(id),{phase:'DRAW_DONE',drawLocked:true});if(redraw)delete db.assignments[id];assignment(id);save();},
  form:(id,member)=>({...db.forms[who(id,member)],openMode:room(id).secrecyMode==='OPEN'}),
  saveForm:(id,data,member)=>{const index=who(id,member);db.forms[index]={...db.forms[index],...data};if(data.displayName) people(id).find(x=>x.memberId===(member||'me')).displayName=data.displayName;save();},
  people:id=>({participants:people(id)}),
  kick:(id,member)=>{if(room(id).drawLocked||member==='me')fail('Участника нельзя удалить.');db.people[id]=people(id).filter(x=>x.memberId!==member);room(id).memberCount--;save();},
  requests:id=>db.requests[id]||[],
  askChange:(id,data)=>{(db.requests[id]||=[]).push({...data,id:uid(),displayName:'Фита',status:'PENDING'});save();},
  decide:(id,req,data)=>{const x=db.requests[id].find(y=>y.id===req);x.status=data.approve?'APPROVED':'REJECTED';x.until=Date.now()+data.editWindowHours*3600000;if(data.approve&&x.addTitle)items(id,true).push({...wish(x.addTitle,'🎁'),url:x.addUrl});save();},
  wishlists:()=>db.lists.map(view),
  wishlist:(id,inRoom,member)=>inRoom?{items:items(id,true,member),canEdit:member?true:canEdit(id)}:view(list(id)),
  createList:data=>{const l={...data,id:uid(),shareToken:uid(),items:[]};db.lists.unshift(l);save();return view(l);},
  renameList:(id,data)=>{Object.assign(list(id),data);save();return view(list(id));},
  deleteList:id=>{db.lists=db.lists.filter(x=>x.id!==id);save();},
  attach:(id,roomId)=>copy(list(id).items,roomId),
  copy:(id,fromRoomId)=>copy(items(fromRoomId,true),id),
  shared:key=>view(db.lists.find(x=>x.shareToken===key)||fail('Ссылка недоступна.')),
  saveItem:(id,inRoom,itemId,data,member)=>{const rows=items(id,inRoom,member);const x={...data,id:itemId||uid(),imageUrl:db.images[data.imageId]};const index=rows.findIndex(row=>row.id===itemId);if(index<0)rows.push(x);else rows[index]={...rows[index],...x};save();return x;},
  removeItem:(id,inRoom,itemId,member)=>{const rows=items(id,inRoom,member);const index=rows.findIndex(x=>x.id===itemId);if(index>=0)rows.splice(index,1);save();},
  upload:async (_id,_room,file)=>{const key=uid();const url=await new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(reader.result);reader.onerror=reject;reader.readAsDataURL(file);});db.images[key]=url;return {id:key,url};},
  chat:id=>db.chats[id]||[],
  sendChat:(id,message)=>{(db.chats[id]||=[]).push({message,id:uid()});save();return demo.chat(id);},
};
