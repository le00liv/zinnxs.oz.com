// =============================================================================
// BANCO DE DADOS: ORDEM PARANORMAL v1.3 (COMPLETO)
// =============================================================================

const DB_ORIGINS = {
    "academico": { name: "Acadêmico", desc: "Gasta 2 PE para +5 em testes de Intelecto." },
    "agente_saude": { name: "Agente de Saúde", desc: "Soma INT na cura." },
    "amnesico": { name: "Amnésico", desc: "Recupera PE ao lembrar do passado." },
    "artista": { name: "Artista", desc: "+5 em Presença contra quem conhece sua obra." },
    "atleta": { name: "Atleta", desc: "Gasta 2 PE para +5 em testes físicos." },
    "chef": { name: "Chef", desc: "Alimento dá benefício duplo." },
    "criminoso": { name: "Criminoso", desc: "+1 item de Categoria I." },
    "cultista": { name: "Cultista Arrependido", desc: "Começa com Poder Paranormal (Custa meia SAN)." },
    "desgarrado": { name: "Desgarrado", desc: "+1 PV a cada 5% de NEX." },
    "engenheiro": { name: "Engenheiro", desc: "Reduz a categoria de um item em I." },
    "executivo": { name: "Executivo", desc: "Gasta 2 PE para +5 em testes sociais." },
    "investigador": { name: "Investigador", desc: "Gasta 1 PE para +5 em procurar pistas." },
    "lutador": { name: "Lutador", desc: "+2 em dano corpo a corpo." },
    "magnata": { name: "Magnata", desc: "Limite de Crédito +1." },
    "militar": { name: "Militar", desc: "+2 em dano com armas de fogo." },
    "operario": { name: "Operário", desc: "+1 ataque e dano com arma escolhida." },
    "policial": { name: "Policial", desc: "+2 em Defesa." },
    "religioso": { name: "Religioso", desc: "+5 em testes para acalmar." },
    "servidor": { name: "Servidor Público", desc: "Apoio mental aos aliados." },
    "teorico": { name: "Teórico da Conspiração", desc: "Resistência a Dano Mental igual a INT." },
    "ti": { name: "T.I.", desc: "Usa Tecnologia para testes de INT." },
    "trabalhador": { name: "Trabalhador Rural", desc: "Ignora terreno difícil, +5 em Sobrevivência." },
    "trambiqueiro": { name: "Trambiqueiro", desc: "Enganação substitui perícias sociais." },
    "universitario": { name: "Universitário", desc: "+1 PE e +1 Limite de PE." },
    "vitima": { name: "Vítima", desc: "+1 Sanidade a cada 5% de NEX." },
    // Homebrews
    "gamer": { name: "Gamer (OV)", desc: "Rerola testes de Tecnologia." },
    "serial": { name: "Serial Killer (OV)", desc: "Recupera PE ao matar." }
};

const DB_ITEMS = [
    // ARMAS CORPO A CORPO
    {n:"Adaga", cat:"Arma", t:"Simples C.a.C", d:"1d4 C", c:"19", w:1},
    {n:"Bastão", cat:"Arma", t:"Simples C.a.C", d:"1d6/1d8 I", c:"20", w:1},
    {n:"Canivete", cat:"Arma", t:"Simples C.a.C", d:"1d4 P", c:"19", w:1},
    {n:"Faca", cat:"Arma", t:"Simples C.a.C", d:"1d4 C", c:"19", w:1},
    {n:"Martelo", cat:"Arma", t:"Simples C.a.C", d:"1d6 I", c:"20", w:1},
    {n:"Machete", cat:"Arma", t:"Simples C.a.C", d:"1d6 C", c:"19", w:1},
    {n:"Acha", cat:"Arma", t:"Tática C.a.C", d:"1d12 C", c:"x3", w:2},
    {n:"Corrente", cat:"Arma", t:"Tática C.a.C", d:"1d8 I", c:"20", w:1},
    {n:"Espada", cat:"Arma", t:"Tática C.a.C", d:"1d8/1d10 C", c:"19", w:1},
    {n:"Gadanho", cat:"Arma", t:"Tática C.a.C", d:"2d4 C", c:"x4", w:2},
    {n:"Katana", cat:"Arma", t:"Tática C.a.C", d:"1d10/1d12 C", c:"19", w:1},
    {n:"Machado", cat:"Arma", t:"Tática C.a.C", d:"1d8 C", c:"x3", w:1},
    {n:"Marreta", cat:"Arma", t:"Tática C.a.C", d:"1d12/3d4 I", c:"20", w:2},
    {n:"Montante", cat:"Arma", t:"Tática C.a.C", d:"2d6 C", c:"19", w:2},
    {n:"Nunchaku", cat:"Arma", t:"Tática C.a.C", d:"1d8 I", c:"20", w:1},
    // ARMAS DE FOGO
    {n:"Pistola", cat:"Arma", t:"Fogo Leve", d:"1d12 B", c:"18", w:1},
    {n:"Revólver", cat:"Arma", t:"Fogo Leve", d:"2d6 B", c:"19/x3", w:1},
    {n:"Submetralhadora", cat:"Arma", t:"Fogo Leve", d:"2d6 B", c:"19/x3", w:1},
    {n:"Arco", cat:"Arma", t:"Disparo", d:"1d6 P", c:"x3", w:1},
    {n:"Balestra", cat:"Arma", t:"Disparo", d:"1d12 P", c:"19", w:2},
    {n:"Espingarda", cat:"Arma", t:"Fogo Pesada", d:"4d6 B", c:"x3", w:2},
    {n:"Fuzil de Assalto", cat:"Arma", t:"Fogo Pesada", d:"2d10 B", c:"19/x3", w:2},
    {n:"Fuzil de Precisão", cat:"Arma", t:"Fogo Pesada", d:"2d10 B", c:"19/x3", w:2},
    {n:"Metralhadora", cat:"Arma", t:"Fogo Pesada", d:"2d12 B", c:"x3", w:2},
    {n:"Lança-Chamas", cat:"Arma", t:"Fogo Pesada", d:"6d6 Fogo", c:"-", w:2},
    // PROTEÇÕES
    {n:"Proteção Leve", cat:"Proteção", d:"+5 Def", w:2, def:5},
    {n:"Proteção Pesada", cat:"Proteção", d:"+10 Def", w:5, def:10},
    {n:"Escudo", cat:"Proteção", d:"+2 Def", w:2, def:2},
    {n:"Capacete Tático", cat:"Proteção", d:"+2 Percepção", w:1, def:0},
    // GERAL & ACESSÓRIOS
    {n:"Munição Curta", cat:"Item", d:"Pacote", w:1},
    {n:"Munição Longa", cat:"Item", d:"Pacote", w:1},
    {n:"Munição Grossa", cat:"Item", d:"Pacote", w:1},
    {n:"Flechas", cat:"Item", d:"Pacote", w:1},
    {n:"Kit Médico", cat:"Item", d:"Medicina", w:1},
    {n:"Kit de Perícia", cat:"Item", d:"Ferramentas", w:1},
    {n:"Utensílio", cat:"Item", d:"+2 em Perícia", w:1},
    {n:"Vestimenta", cat:"Item", d:"+2 em Perícia", w:1},
    {n:"Acessório", cat:"Item", d:"+2 em Atributo/Defesa", w:1},
    {n:"Componentes Ritualísticos", cat:"Item", d:"Ocultismo", w:1},
    {n:"Algemas", cat:"Item", d:"Prender", w:1},
    {n:"Lanterna", cat:"Item", d:"Iluminação", w:0},
    {n:"Mochila", cat:"Item", d:"+2 Carga", w:0},
    {n:"Pé de Cabra", cat:"Item", d:"+5 Força (Portas)", w:1},
    {n:"Silenciador", cat:"Item", d:"Furtividade", w:0},
    {n:"Mira Laser", cat:"Item", d:"+2 Margem Ameaça", w:0}
];

const DB_RITUALS = [
    // 1º CÍRCULO
    {n:"Amaldiçoar Arma", c:"1", el:"Sangue", desc:"+1d6 dano elemental na arma."},
    {n:"Amaldiçoar Tecnologia", c:"1", el:"Energia", desc:"Buff em arma de fogo ou kit."},
    {n:"Armadura de Sangue", c:"1", el:"Sangue", desc:"+5 Defesa pela cena."},
    {n:"Cicatrização", c:"1", el:"Morte", desc:"Cura 2d8+2 PV (Toque)."},
    {n:"Coincidência Forçada", c:"1", el:"Energia", desc:"+2 em testes de perícia."},
    {n:"Compreensão Paranormal", c:"1", el:"Conhecimento", desc:"Entende línguas e códigos."},
    {n:"Corpo Adaptado", c:"1", el:"Sangue", desc:"Resiste a ambientes hostis."},
    {n:"Decadência", c:"1", el:"Morte", desc:"2d8+2 Morte (Fortitude reduz)."},
    {n:"Distorcer Aparência", c:"1", el:"Conhecimento", desc:"+10 em Enganação."},
    {n:"Eletrocussão", c:"1", el:"Energia", desc:"3d6 Eletricidade. Vulnerável se metal."},
    {n:"Enfeitiçar", c:"1", el:"Conhecimento", desc:"Muda atitude do alvo (Vontade)."},
    {n:"Espirais da Perdição", c:"1", el:"Morte", desc:"Debuff -1d4 em testes."},
    {n:"Luz", c:"1", el:"Energia", desc:"Ilumina ou cega (Ofuscar)."},
    {n:"Medo Tangível", c:"1", el:"Medo", desc:"Cria aura de pavor."},
    {n:"Ódio Incontrolável", c:"1", el:"Sangue", desc:"+2 ataque/dano, -5 defesa (Fúria)."},
    {n:"Ouvir Sussurros", c:"1", el:"Conhecimento", desc:"+10 em Percepção auditiva."},
    {n:"Perturbação", c:"1", el:"Conhecimento", desc:"3d6 Mental (Vontade)."},
    {n:"Terceiro Olho", c:"1", el:"Conhecimento", desc:"Vê invisível e auras."},
    // 2º CÍRCULO
    {n:"Aprimorar Físico", c:"2", el:"Sangue", desc:"+1 em AGI ou FOR."},
    {n:"Aprimorar Mente", c:"2", el:"Conhecimento", desc:"+1 em INT ou PRE."},
    {n:"Contenção Fantasmagórica", c:"2", el:"Energia", desc:"Prende alvo (Reflexos)."},
    {n:"Descarga de Plasma", c:"2", el:"Energia", desc:"6d6 Eletricidade em área."},
    {n:"Dissipar Ritual", c:"2", el:"Conhecimento", desc:"Anula efeitos mágicos."},
    {n:"Esconder dos Olhos", c:"2", el:"Conhecimento", desc:"Invisibilidade total."},
    {n:"Hemofagia", c:"2", el:"Sangue", desc:"4d6 dano, cura metade."},
    {n:"Inexistir", c:"2", el:"Conhecimento", desc:"Apaga memórias."},
    {n:"Paradoxo", c:"2", el:"Morte", desc:"6d6 Morte (não afeta inorgânico)."},
    {n:"Purgatório", c:"2", el:"Sangue", desc:"Área de chamas (Dano por turno)."},
    {n:"Tela de Ruído", c:"2", el:"Energia", desc:"30 PV temporários."},
    {n:"Velocidade Mortal", c:"2", el:"Morte", desc:"Ação padrão extra."},
    // 3º CÍRCULO
    {n:"Alterar Memória", c:"3", el:"Conhecimento", desc:"Reescreve lembranças."},
    {n:"Cinerária", c:"3", el:"Energia", desc:"Nuvem de poeira (Camuflagem total)."},
    {n:"Forma Monstruosa", c:"3", el:"Sangue", desc:"Transformação (+5 FOR, Tamanho Grande)."},
    {n:"Mente Macabra", c:"3", el:"Conhecimento", desc:"Lê pensamentos profundos."},
    {n:"Tentáculos de Lodo", c:"3", el:"Morte", desc:"Agarra e esmaga inimigos na área."},
    // 4º CÍRCULO
    {n:"Deflagração de Energia", c:"4", el:"Energia", desc:"20d6 em área enorme."},
    {n:"Fim Inevitável", c:"4", el:"Morte", desc:"10d10 Morte ou morte instantânea."},
    {n:"Manancial", c:"4", el:"Sangue", desc:"Chuva de sangue ácido."},
    {n:"Onisciência", c:"4", el:"Conhecimento", desc:"Sabe tudo no local (Passado/Futuro)."}
];

const DB_ABILITIES = [
    {n:"Ataque Especial", t:"Combatente", desc:"Gasta 2 PE para +5 no ataque ou dano."},
    {n:"Tiro de Cobertura", t:"Combatente", desc:"Atrapalha inimigo (-5 ataque)."},
    {n:"Perito", t:"Especialista", desc:"+1d6 em testes de perícias escolhidas."},
    {n:"Eclético", t:"Especialista", desc:"Não sofre penalidade por não ser treinado."},
    {n:"Escolhido pelo Outro Lado", t:"Ocultista", desc:"Resistência a rituais."},
    {n:"Improvisar Componentes", t:"Ocultista", desc:"Não precisa de componentes para rituais básicos."},
    {n:"Afortunado", t:"Geral", desc:"Rola novamente resultados 1."},
    {n:"Sangue de Ferro", t:"Geral", desc:"+2 PV por NEX."},
    {n:"Potencial Aprimorado", t:"Geral", desc:"+1 PE por NEX."},
    {n:"Transcender", t:"Geral", desc:"Recebe poder de outro elemento."},
    {n:"Saque Rápido", t:"Geral", desc:"Saca itens e recarrega como ação livre."},
    {n:"Sentido Tático", t:"Geral", desc:"Soma INT na Iniciativa."},
    {n:"Tanque de Guerra", t:"Geral", desc:"Reduz penalidade de armadura, aumenta resistência."},
    {n:"Ninja Urbano", t:"Geral", desc:"Pode usar armas táticas leves com AGI."},
    {n:"Ritual Predileto", t:"Geral", desc:"Reduz custo de 1 ritual em -1 PE."}
];

const SKILLS_LIST = [
    {id:"acrobacia", n:"Acrobacia", a:"agi"}, {id:"adestramento", n:"Adestramento", a:"pre"},
    {id:"artes", n:"Artes", a:"pre"}, {id:"atletismo", n:"Atletismo", a:"for"},
    {id:"atualidades", n:"Atualidades", a:"int"}, {id:"ciencias", n:"Ciências", a:"int"},
    {id:"crime", n:"Crime", a:"agi"}, {id:"diplomacia", n:"Diplomacia", a:"pre"},
    {id:"enganacao", n:"Enganação", a:"pre"}, {id:"fortitude", n:"Fortitude", a:"vig"},
    {id:"furtividade", n:"Furtividade", a:"agi"}, {id:"iniciativa", n:"Iniciativa", a:"agi"},
    {id:"intimidacao", n:"Intimidação", a:"pre"}, {id:"intuicao", n:"Intuição", a:"pre"},
    {id:"investigacao", n:"Investigação", a:"int"}, {id:"luta", n:"Luta", a:"for"},
    {id:"medicina", n:"Medicina", a:"int"}, {id:"ocultismo", n:"Ocultismo", a:"int"},
    {id:"percepcao", n:"Percepção", a:"pre"}, {id:"pilotagem", n:"Pilotagem", a:"agi"},
    {id:"pontaria", n:"Pontaria", a:"agi"}, {id:"profissao", n:"Profissão", a:"int"},
    {id:"reflexos", n:"Reflexos", a:"agi"}, {id:"religiao", n:"Religião", a:"pre"},
    {id:"sobrevivencia", n:"Sobrevivência", a:"int"}, {id:"tatica", n:"Tática", a:"int"},
    {id:"tecnologia", n:"Tecnologia", a:"int"}, {id:"vontade", n:"Vontade", a:"pre"}
];

// =============================================================================
// APP CONTROLLER
// =============================================================================

class App {
    constructor() {
        this.data = { inventory: [], rituals: [], abilities: [] };
        this.init();
    }

    init() {
        this.populateDropdowns();
        this.renderSkills();
        const saved = localStorage.getItem('oz_compendium_data');
        if(saved) this.loadFromJSON(JSON.parse(saved));
        else this.calcStats();
    }

    populateDropdowns() {
        const orgSel = document.getElementById('char_origin');
        for (const [key, val] of Object.entries(DB_ORIGINS)) {
            const opt = document.createElement('option'); opt.value = key; opt.innerText = val.name; orgSel.appendChild(opt);
        }
        const nexSel = document.getElementById('char_nex');
        for(let i=5; i<=99; i+=5) {
            const opt = document.createElement('option'); opt.value = i; opt.innerText = i + "%"; nexSel.appendChild(opt);
        }
        const itemSel = document.getElementById('db-item-select');
        DB_ITEMS.forEach((i, idx) => {
            const opt = document.createElement('option'); opt.value = idx; opt.innerText = i.n; itemSel.appendChild(opt);
        });
        const ritSel = document.getElementById('db-ritual-select');
        DB_RITUALS.forEach((r, idx) => {
            const opt = document.createElement('option'); opt.value = idx; opt.innerText = `${r.n} (${r.c})`; ritSel.appendChild(opt);
        });
        const abSel = document.getElementById('db-ability-select');
        DB_ABILITIES.forEach((a, idx) => {
            const opt = document.createElement('option'); opt.value = idx; opt.innerText = `${a.n} (${a.t})`; abSel.appendChild(opt);
        });
    }

    renderSkills() {
        const c = document.getElementById('skills-container');
        c.innerHTML = "";
        SKILLS_LIST.forEach(s => {
            const div = document.createElement('div');
            div.className = 'skill-card'; div.id = 'card_' + s.id;
            div.innerHTML = `
                <div style="display:flex; align-items:center;">
                    <button class="skill-roll-btn" onclick="app.rollSkill('${s.n}', '${s.a}', 'grade_${s.id}')"><i class="fas fa-dice-d20"></i></button>
                    <div><div class="skill-name">${s.n}</div><div class="skill-attr">${s.a.toUpperCase()}</div></div>
                </div>
                <div style="display:flex; align-items:center; gap:5px;">
                    <select id="grade_${s.id}" class="skill-grade" onchange="app.calcStats()">
                        <option value="0">---</option><option value="5">TR</option><option value="10">VT</option><option value="15">EX</option>
                    </select>
                    <div class="skill-val" id="total_${s.id}">+0</div>
                </div>
            `;
            c.appendChild(div);
        });
    }

    updateOrigin() {
        const d = DB_ORIGINS[document.getElementById('char_origin').value];
        document.getElementById('origin-desc').innerText = d ? d.desc : "Selecione uma origem.";
    }

    calcStats() {
        const agi = parseInt(document.getElementById('attr_agi').value)||0;
        const str = parseInt(document.getElementById('attr_for').value)||0;
        const int = parseInt(document.getElementById('attr_int').value)||0;
        const pre = parseInt(document.getElementById('attr_pre').value)||0;
        const vig = parseInt(document.getElementById('attr_vig').value)||0;
        
        const nex = parseInt(document.getElementById('char_nex').value)||5;
        const cls = document.getElementById('char_class').value;
        const lvl = Math.floor(nex/5) || 1;

        let hpB=20, hpL=4, peB=2, peL=2, sanB=12, sanL=3;
        if(cls==='especialista'){hpB=16;hpL=3;peB=3;peL=3;sanB=16;sanL=4;}
        if(cls==='ocultista'){hpB=12;hpL=2;peB=4;peL=4;sanB=20;sanL=5;}
        
        const lC = lvl>0 ? lvl-1 : 0;
        const maxPV = hpB + vig + (lC*(hpL+vig));
        const maxPE = peB + pre + (lC*(peL+pre));
        const maxSAN = sanB + (lC*sanL);

        document.getElementById('pv-total').innerText = maxPV;
        document.getElementById('pe-total').innerText = maxPE;
        document.getElementById('san-total').innerText = maxSAN;

        // Força atualização visual das barras
        this.updateBar('pv', maxPV);
        this.updateBar('san', maxSAN);
        this.updateBar('pe', maxPE);

        let equipDef=0; this.data.inventory.forEach(i=>{if(i.cat==="Proteção")equipDef+=(i.def||0);});
        document.getElementById('defesa-val').innerText=10+agi+equipDef;
        document.getElementById('esquiva-val').innerText=10+agi+equipDef+(parseInt(document.getElementById('grade_reflexos').value)||0);
        document.getElementById('limit-pe').innerText=lvl;
        document.getElementById('dt-rituals').innerText=10+pre+lvl;

        SKILLS_LIST.forEach(s => {
            const aV=(s.a==='agi'?agi:s.a==='for'?str:s.a==='int'?int:s.a==='pre'?pre:vig);
            const gradeVal = parseInt(document.getElementById(`grade_${s.id}`).value)||0;
            const card = document.getElementById('card_' + s.id);
            if(card) {
                card.className = 'skill-card'; 
                if(gradeVal === 5) card.classList.add('trained');
                else if(gradeVal === 10) card.classList.add('veteran');
                else if(gradeVal === 15) card.classList.add('expert');
            }
            const t=aV+gradeVal;
            document.getElementById(`total_${s.id}`).innerText=(t>=0?"+"+t:t);
        });
    }

    updateBar(type, max) {
        const currInput = document.getElementById(type + '_curr');
        let val = parseInt(currInput.value);
        if(isNaN(val)) { val = max; currInput.value = max; }
        const pct = Math.min(100, Math.max(0, (val / max) * 100));
        const bar = document.getElementById('bar-' + type);
        if(bar) bar.style.width = pct + '%';
    }

    modStat(id, v) { 
        const el = document.getElementById(id+'_curr'); 
        const max = parseInt(document.getElementById(id.split('_')[0]+'-total').innerText);
        let val = (parseInt(el.value)||max) + v;
        el.value = val;
        this.updateBar(id.split('_')[0], max);
    }

    renderInventory() {
        const l=document.getElementById('inventory-list');
        const wa=document.getElementById('attacks-list');
        const pl=document.getElementById('equipped-protection-list');
        l.innerHTML=""; wa.innerHTML=""; pl.innerHTML="";
        let hasArmor=false;

        this.data.inventory.forEach((i,idx)=>{
            const d=document.createElement('div'); d.className='item-row';
            d.innerHTML=`<span class="item-name">${i.n}</span><span style="font-size:0.8rem">${i.cat}</span><span style="font-size:0.8rem">${i.w}kg</span><div style="text-align:right"><button class="btn-icon" onclick="app.remItem(${idx})"><i class="fas fa-trash"></i></button></div><div class="item-mod" style="grid-column:1/-1"><input type="text" placeholder="Modificações..." value="${i.mod||''}" onchange="app.modItem(${idx},this.value)"></div>`;
            l.appendChild(d);

            if(i.cat==="Arma"){
                const skill=(i.t.includes('Fogo'))?'Pontaria':'Luta';
                const attr=(skill==='Pontaria')?'agi':'for';
                const w=document.createElement('div'); w.className='weapon-card';
                w.innerHTML=`<div class="weapon-header"><span>${i.n}</span><span>${i.d}</span></div><div class="weapon-stats"><span>CRÍT: ${i.c}</span><span>${i.t}</span></div><div class="weapon-actions"><button onclick="app.rollSkill('Ataque (${i.n})','${attr}','grade_${skill.toLowerCase()}')">Atacar</button><button onclick="app.rollDice('${i.d}')">Dano</button></div>`;
                wa.appendChild(w);
            }
            if(i.cat==="Proteção"){ hasArmor=true; pl.innerHTML+=`<div>${i.n} (${i.d})</div>`; }
        });
        if(!hasArmor) pl.innerHTML="Nenhuma.";
        this.calcStats();
    }

    addItemDB(){const i=document.getElementById('db-item-select').value; if(i==="")return; this.data.inventory.push({...DB_ITEMS[i], mod:""}); this.renderInventory();}
    addCustomItem(){const n=prompt("Nome:"); if(!n)return; this.data.inventory.push({n:n, cat:"Geral", w:1, mod:"", d:"-"}); this.renderInventory();}
    remItem(i){this.data.inventory.splice(i,1); this.renderInventory();}
    modItem(i,v){this.data.inventory[i].mod=v;}

    renderRituals(){
        const l=document.getElementById('rituals-list'); l.innerHTML="";
        this.data.rituals.forEach((r,idx)=>{
            const d=document.createElement('div'); d.className='ritual-card';
            let c="#fff"; if(r.el==="Sangue")c="#b91c1c"; if(r.el==="Energia")c="#a855f7"; if(r.el==="Morte")c="#444"; if(r.el==="Conhecimento")c="#eab308";
            d.style.borderLeftColor=c;
            d.innerHTML=`<div class="rit-circle">${r.c}</div><div class="item-header"><span style="color:${c}">${r.n}</span><button class="btn-icon" onclick="app.remRitual(${idx})"><i class="fas fa-trash"></i></button></div><div class="rit-el">${r.el}</div><div class="rit-desc">${r.desc}</div>`;
            l.appendChild(d);
        });
    }
    addRitualDB(){const i=document.getElementById('db-ritual-select').value; if(i==="")return; this.data.rituals.push({...DB_RITUALS[i]}); this.renderRituals();}
    remRitual(i){this.data.rituals.splice(i,1); this.renderRituals();}

    renderAbilities(){
        const l=document.getElementById('abilities-list'); l.innerHTML="";
        this.data.abilities.forEach((a,idx)=>{
            const d=document.createElement('div'); d.className='item-row';
            d.innerHTML=`<div class="item-header"><span>${a.n}</span><button class="btn-icon" onclick="app.remAbility(${idx})"><i class="fas fa-trash"></i></button></div><div class="item-meta" style="color:var(--accent)">${a.t}</div><div style="font-size:0.8rem;color:#aaa;margin-top:5px;">${a.desc}</div>`;
            l.appendChild(d);
        });
    }
    addAbilityDB(){const i=document.getElementById('db-ability-select').value; if(i==="")return; this.data.abilities.push({...DB_ABILITIES[i]}); this.renderAbilities();}
    remAbility(i){this.data.abilities.splice(i,1); this.renderAbilities();}

    rollDice(f){
        try{
            const m=f.toLowerCase().match(/(\d+)d(\d+)/); if(!m)return;
            const n=parseInt(m[1]), face=parseInt(m[2]);
            let r=[], t=0; for(let i=0;i<n;i++){let v=Math.floor(Math.random()*face)+1; r.push(v); t+=v;}
            let c=""; if(face===20&&n===1){if(t===20)c="log-crit"; if(t===1)c="log-fail";}
            this.log(`Rolagem ${f}`, `[${r.join(', ')}]`, t, c);
        }catch(e){}
    }
    rollSkill(n, a, gId){
        const aVal=parseInt(document.getElementById('attr_'+a).value)||0;
        const gVal=parseInt(document.getElementById(gId).value)||0;
        const d20=Math.floor(Math.random()*20)+1;
        const t=d20+aVal+gVal;
        let c=""; if(d20===20)c="log-crit"; if(d20===1)c="log-fail";
        this.log(`Teste ${n}`, `d20(${d20}) + ${aVal+gVal}`, t, c);
    }
    log(t, d, r, c){
        const l=document.getElementById('dice-log');
        l.innerHTML=`<div class="log-entry"><div>${t}</div><div style="font-size:0.8em;color:#666">${d}</div><div style="font-weight:bold;font-size:1.1rem" class="${c}">= ${r}</div></div>`+l.innerHTML;
    }
    clearLog(){ document.getElementById('dice-log').innerHTML = ""; }

    toggleSidebar(){
        document.getElementById('sidebar').classList.toggle('active');
        document.querySelector('.sidebar-overlay').classList.toggle('active');
    }

    openTab(id){
        document.querySelectorAll('.tab-content').forEach(e=>e.classList.remove('active'));
        document.querySelectorAll('.nav-btn').forEach(e=>e.classList.remove('active'));
        document.getElementById('tab-'+id).classList.add('active');
        // Fecha menu mobile ao clicar
        if(window.innerWidth <= 768) this.toggleSidebar();
    }
    
    saveSheet(){
        const i={}; document.querySelectorAll('input, select').forEach(e=>{if(e.id)i[e.id]=e.value;});
        localStorage.setItem('oz_compendium_data', JSON.stringify({inputs:i, data:this.data}));
        alert("Ficha Salva!");
    }
    loadFromJSON(j){
        for(const [k,v] of Object.entries(j.inputs)){const e=document.getElementById(k); if(e)e.value=v;}
        this.data=j.data||{inventory:[], rituals:[], abilities:[]};
        this.renderInventory(); this.renderRituals(); this.renderAbilities(); this.updateOrigin(); this.calcStats();
    }
    resetSheet(){if(confirm("Resetar?")){localStorage.removeItem('oz_compendium_data'); location.reload();}}
}

const app = new App();