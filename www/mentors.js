/* Ilustrações vetoriais originais inspiradas em figuras históricas, não retratos documentais. */
const MENTORS={
 hipatia:{name:'Hipátia',field:'Números e geometria',era:'Alexandria · séc. IV–V',symbol:'π',skin:'#d99572',hair:'#463538',coat:'#315b70',accent:'#d5e7d9',style:'long',tip:'Divida um problema grande em pequenos passos.'},
 khwarizmi:{name:'Al-Khwarizmi',field:'Álgebra',era:'Bagdá · séc. IX',symbol:'x',skin:'#be835c',hair:'#4b3532',coat:'#9b623c',accent:'#fae2b9',style:'turban',tip:'Isole a incógnita e mantenha os dois lados em equilíbrio.'},
 pitagoras:{name:'Pitágoras',field:'Geometria e trigonometria',era:'Grécia antiga',symbol:'△',skin:'#d9a47d',hair:'#798b8a',coat:'#58705a',accent:'#e9e6c8',style:'beard',tip:'Desenhe o triângulo e identifique as relações entre os lados.'},
 gauss:{name:'Gauss',field:'Aritmética e probabilidade',era:'Alemanha · 1777–1855',symbol:'Σ',skin:'#e5b68a',hair:'#7a6254',coat:'#4f5f8b',accent:'#dfe1f5',style:'cap',tip:'Procure padrões antes de começar a calcular.'},
 euler:{name:'Euler',field:'Funções e matemática avançada',era:'Suíça · 1707–1783',symbol:'e',skin:'#e3b294',hair:'#b9b6aa',coat:'#536c76',accent:'#d6ecf0',style:'wig',tip:'Uma boa notação torna ideias difíceis mais simples.'},
 newton:{name:'Newton',field:'Cálculo e mecânica',era:'Inglaterra · 1643–1727',symbol:'∫',skin:'#d6a988',hair:'#78523c',coat:'#77543e',accent:'#f0deb9',style:'newton',tip:'Pense nas grandezas que mudam, e no que permanece constante.'},
 galileu:{name:'Galileu',field:'Movimento e óptica',era:'Itália · 1564–1642',symbol:'v',skin:'#d9a886',hair:'#c4c0ae',coat:'#5b536f',accent:'#e8dfef',style:'beard',tip:'Observe, meça e confira as unidades. A experiência é uma excelente professora.'},
 carnot:{name:'Carnot',field:'Termodinâmica',era:'França · 1796–1832',symbol:'η',skin:'#e8b797',hair:'#583d36',coat:'#9d5f51',accent:'#fae0d4',style:'short',tip:'Identifique de onde a energia vem e para onde ela vai.'},
 faraday:{name:'Faraday',field:'Eletricidade e magnetismo',era:'Inglaterra · 1791–1867',symbol:'Ω',skin:'#ecc29e',hair:'#b6aca0',coat:'#355d64',accent:'#d5ebe4',style:'wig',tip:'Considere a relação entre as grandezas antes de substituir os valores.'},
 einstein:{name:'Einstein',field:'Relatividade',era:'Alemanha · 1879–1955',symbol:'c²',skin:'#e3b8a0',hair:'#d5d2c7',coat:'#555c70',accent:'#dbe6f5',style:'wild',tip:'Comece com as hipóteses e questione o que você considera óbvio.'},
 curie:{name:'Marie Curie',field:'Radioatividade',era:'Polônia e França · 1867–1934',symbol:'λ',skin:'#e7b9a3',hair:'#735148',coat:'#4b6670',accent:'#f3dbea',style:'bun',tip:'Acompanhe as mudanças em cada intervalo e confira sua interpretação.'}
};
const MATH_MENTORS=['hipatia','hipatia','gauss','khwarizmi','pitagoras','euler','pitagoras','gauss','newton','euler'];
const mentorId=t=>t.id==='p_half'?'curie':t.id.startsWith('p_')?PHYS_UNITS[t.ui].mentor:MATH_MENTORS[t.ui];

const MENTOR_IMAGES={hipatia:'hipatia.png',khwarizmi:'al-khwarizmi.png',pitagoras:'pitagoras.png',gauss:'gauss.png',euler:'euler.png',newton:'newton.png',galileu:'galileu.png',carnot:'carnot.png',faraday:'faraday.png',einstein:'einstein.png',curie:'marie-curie.png'};
function portrait(id,mode=''){
 const m=MENTORS[id];if(!m)return '';
 return '<img class="portrait '+mode+'" src="images/'+MENTOR_IMAGES[id]+'" width="444" height="400" alt="Ilustração de '+m.name+'" decoding="async">';
}
const MENTOR_BIO={
 hipatia:['Matemática, filósofa e professora de Alexandria, ensinou e comentou conhecimentos matemáticos e astronômicos da Antiguidade.','y=x² (exemplo de parábola; não atribuída a Hipátia)','Estudar relações geométricas e curvas.'],
 khwarizmi:['Matemático do mundo islâmico medieval. Sua obra sistematizou métodos para resolver equações e influenciou a álgebra.','x²+10x=39 → (x+5)²=64','Completar quadrados para encontrar a raiz positiva x=3, conforme o contexto histórico.'],
 pitagoras:['Filósofo grego ligado à tradição pitagórica. A relação que leva seu nome já era conhecida em culturas anteriores.','a²+b²=c²','Calcular distâncias em triângulos retângulos.'],
 gauss:['Matemático que contribuiu para teoria dos números, astronomia, estatística e geodésia.','E=Σ(yᵢ−ŷᵢ)² (mínimos quadrados, também associados a Legendre)','Ajustar modelos a dados minimizando os quadrados dos erros.'],
 euler:['Matemático suíço de grande influência em análise, teoria dos números e notação matemática.','eⁱᶿ=cos θ+i sen θ','Relacionar números complexos, exponenciais e trigonometria.'],
 newton:['Físico e matemático inglês que formulou as leis do movimento e da gravitação e desenvolveu o cálculo independentemente de Leibniz.','ΣF⃗=m a⃗; F=Gm₁m₂/r²','Analisar forças e movimento e calcular a gravitação entre massas pontuais.'],
 galileu:['Cientista italiano que estudou a queda dos corpos, o movimento e observações astronômicas, ajudando a consolidar a ciência experimental.','d=gt²/2 (queda a partir do repouso, sem resistência do ar, g constante)','Prever deslocamento na queda idealizada.'],
 carnot:['Engenheiro francês que estudou o limite das máquinas térmicas e lançou bases para a termodinâmica.','ηmáx=1−Tfria/Tquente','Estimar o rendimento máximo entre duas fontes térmicas (em K).'],
 faraday:['Cientista inglês que descobriu a indução eletromagnética, base de muitos geradores e transformadores.','ε=−N·dΦ/dt','Calcular a força eletromotriz induzida por variação de fluxo.'],
 einstein:['Físico que desenvolveu as teorias da relatividade e contribuiu para a física quântica, incluindo o efeito fotoelétrico.','E₀=mc²','Relacionar massa à energia de repouso.'],
 curie:['Cientista que pesquisou a radioatividade e, com Pierre Curie, descobriu polônio e rádio. Recebeu Nobel de Física e Química.','N(t)=N₀·(1/2)^(t/T½) (lei de decaimento relacionada, não atribuída a Curie)','Estimar a quantidade esperada de núcleos radioativos restantes.']
};
