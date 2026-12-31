const MATH_UNITS=[
{title:'Fundamentos',desc:'Recupere a fluência com números.',icon:'+',topics:[['add','Adição e subtração'],['mul','Multiplicação'],['div','Divisão e números negativos']]},
{title:'Números e proporções',desc:'Matemática do cotidiano.',icon:'½',topics:[['frac','Frações'],['decimal','Números decimais'],['pct','Porcentagens e proporções']]},
{title:'Aritmética',desc:'Operações e expressões.',icon:'x²',topics:[['pow','Potências e raízes'],['expr','Ordem das operações'],['gcd','Divisibilidade e MDC']]},
{title:'Álgebra',desc:'Descubra incógnitas e padrões.',icon:'x',topics:[['linear','Equações do 1º grau'],['system','Sistemas de equações'],['quad','Equações do 2º grau'],['ineq','Inequações']]},
{title:'Geometria',desc:'Espaço, forma e medidas.',icon:'△',topics:[['area','Áreas e volumes'],['pyth','Teorema de Pitágoras'],['angle','Ângulos']]},
{title:'Funções',desc:'Relações entre grandezas.',icon:'f(x)',topics:[['fun','Funções afins e quadráticas'],['expo','Exponenciais'],['log','Logaritmos']]},
{title:'Trigonometria',desc:'Ângulos e relações métricas.',icon:'sin',topics:[['trig','Seno, cosseno e tangente'],['rad','Radianos e graus']]},
{title:'Probabilidade e estatística',desc:'Interprete dados e incertezas.',icon:'σ',topics:[['mean','Média e mediana'],['prob','Probabilidade'],['comb','Análise combinatória']]},
{title:'Cálculo',desc:'Estude mudança e acumulação.',icon:'∫',topics:[['lim','Limites'],['der','Derivadas'],['int','Integrais']]},
{title:'Matemática avançada',desc:'Ferramentas de engenharia.',icon:'∑',topics:[['vec','Vetores'],['mat','Matrizes e determinantes'],['ode','Equações diferenciais']]}
];
const MATH_TOPICS=MATH_UNITS.flatMap((u,ui)=>u.topics.map(([id,name])=>({id,name,ui})));
const R=(a,b)=>Math.floor(Math.random()*(b-a+1))+a;
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){let j=R(0,i);[a[i],a[j]]=[a[j],a[i]]}return a};
function fmt(n){return typeof n==='number'?String(Math.round(n*1000000)/1000000).replace('.',','):String(n)}
function gcd(a,b){return b?gcd(b,a%b):Math.abs(a)}
function fract(a,b){let d=gcd(a,b);a/=d;b/=d;return b===1?String(a):a+'/'+b}
function Q(prompt,correct,explain,wrong=[],step=1){
 let c=fmt(correct), opts=[c,...wrong.map(fmt)].filter((v,i,a)=>a.indexOf(v)===i);
 if(typeof correct==='number'){for(let i=1;opts.length<4;i++){let v=fmt(correct+(i%2?1:-1)*Math.ceil(i/2)*step);if(!opts.includes(v))opts.push(v)}}
 if(opts.length<4)throw Error('Opções insuficientes: '+prompt);
 return {prompt,correct:c,explain,options:shuffle(opts.slice(0,4))};
}
function generateMath(id,level=1){
 let l=Math.max(1,Math.min(3,level)),a=R(2,5+l*3),b=R(2,5+l*3),c=R(2,6+l),x=R(2,5+l*2),n=R(2,3+l),k=R(2,4+l),d=R(2,8),z;
 switch(id){
 case 'add':{let a=R(2,10**l-1),b=R(1,10**l-1),sub=R(0,1);if(sub&&b>a)[a,b]=[b,a];z=sub?a-b:a+b;return Q(a+(sub?' − ':' + ')+b+' = ?',z,sub?'Retire '+b+' de '+a+'. Restam '+z+'.':'Some '+a+' e '+b+'. O resultado é '+z+'.',[z+10,z-1,z+1]);}
 case 'mul':{let a=R(2,6+l*6),b=R(2,6+l*4);return Q(a+' × '+b+' = ?',a*b,'Multiplicar é somar '+a+' em '+b+' grupos: '+a*b+'.',[a+b,a*(b+1),a*(b-1)]);}
 case 'div':{let a=R(2,7*l),b=R(2,8*l),s=l>1&&R(0,1)?-1:1;return Q(s*a*b+' ÷ '+b+' = ?',s*a,'Divida os módulos: '+a*b+' ÷ '+b+' = '+a+'. '+(s<0?'Sinais diferentes produzem resultado negativo.':'Sinais iguais produzem resultado positivo.'),[-s*a,s*a+1,s*a-1]);}
 case 'frac':{
   let den=R(3,8+l*3),a=R(1,den-1),b=R(1,den-1),den2=l===1?den:den+1,kind=l===1?R(0,1):R(0,3),c,wrong,ex;
   const left=a+'/'+den,right=b+'/'+den2;
   if(kind===0||kind===1){
     const sign=kind===0?1:-1,base=den===den2?den:den*den2,num=a*(base/den)+sign*b*(base/den2);
     c=fract(num,base);ex='Denominador comum: '+base+'. ('+a*(base/den)+(sign===1?' + ':' − ')+b*(base/den2)+')/'+base+' = '+c+'.';
     wrong=[fract(a+sign*b,den+den2),fract(num+1,base),fract(num-1,base),fract(num+2,base)];
     return Q(left+(sign===1?' + ':' − ')+right+' = ?',c,ex,wrong);
   }
   if(kind===2){c=fract(a*b,den*den2);return Q(left+' × '+right+' = ?',c,'Multiplique numeradores e denominadores: '+a*b+'/'+(den*den2)+' = '+c+'.',[fract(a+b,den+den2),fract(a*b+1,den*den2),fract(a*b+2,den*den2),fract(a*b-1,den*den2)]);}
   c=fract(a*den2,den*b);return Q(left+' ÷ '+right+' = ?',c,'Inverta o divisor: '+left+' × '+den2+'/'+b+' = '+c+'.',[fract(a*b,den*den2),fract(a*den2+1,den*b),fract(a*den2+2,den*b),fract(a*den2-1,den*b)]);
 }
 case 'decimal':{let a=R(11,99)/10,b=R(11,99)/10;return Q(fmt(a)+' + '+fmt(b)+' = ?',a+b,'Alinhe as vírgulas e some as casas correspondentes: '+fmt(a+b)+'.',[a*b,a+b+1,a+b-.1],.1);}
 case 'pct':{let p=[5,10,15,20,25,30,40,50,75][R(0,8)],v=R(2,10*l)*20;return Q('Quanto é '+p+'% de '+v+'?',v*p/100,p+'% = '+fmt(p/100)+'. Multiplique por '+v+' para obter '+fmt(v*p/100)+'.',[v*p/10,v-v*p/100,v*p/100+5]);}
 case 'pow':{if(R(0,1))return Q(a+' elevado a '+n+' = ?',a**n,'Multiplique '+a+' por si mesmo '+n+' vezes: '+a**n+'.',[a*n,a**(n-1),a**n+a]);return Q('√'+a*a+' = ?',a,'A raiz quadrada principal é não negativa: '+a+' × '+a+' = '+a*a+'.',[a*a,-a,a+1]);}
 case 'expr':return Q(a+' + '+b+' × '+c+' = ?',a+b*c,'Multiplicação primeiro: '+b+' × '+c+' = '+b*c+'. Depois some '+a+'.',[(a+b)*c,a+b+c,a*b+c]);
 case 'gcd':{let a=k*2,b=k*3;return Q('Qual é o MDC de '+a+' e '+b+'?',k,'Os números são 2 × '+k+' e 3 × '+k+'. Como 2 e 3 são coprimos, o maior divisor comum é '+k+'.',[k*2,k*3,1,k+1]);}
 case 'linear':return Q('Resolva: '+a+'x + '+b+' = '+(a*x+b),x,'Subtraia '+b+' dos dois lados. '+a+'x = '+a*x+'. Divida por '+a+': x = '+x+'.',[x+b,x-1,x+1]);
 case 'system':{let y=R(2,10);return Q('x + y = '+(x+y)+'\nx − y = '+(x-y)+'\nQual é x?',x,'Somando as equações, eliminamos y: 2x = '+2*x+'. Logo, x = '+x+'.',[y,x+y,x-y,x+1]);}
 case 'quad':{let r=R(2,7),s=r+R(1,5);return Q('x² − '+(r+s)+'x + '+r*s+' = 0.\nQual é a maior raiz?',s,'Fatore: (x − '+r+')(x − '+s+') = 0. As raízes são '+r+' e '+s+'. A maior é '+s+'.',[r,-s,r+s]);}
 case 'ineq':return Q(a+'x + '+b+' > '+(a*x+b),'x > '+x,'Subtraia '+b+' e divida pelo coeficiente positivo '+a+'. O sentido da desigualdade se mantém.',['x < '+x,'x ≥ '+x,'x > '+(x+1)]);
 case 'area':{if(l>1&&R(0,1))return Q('Volume de uma caixa de '+a+' m × '+b+' m × '+c+' m?',a*b*c,'Volume = comprimento × largura × altura = '+a*b*c+' m³.',[a*b,a+b+c,2*(a*b+b*c+a*c)]);return Q('Área de um retângulo de '+a+' m por '+b+' m?',a*b,'Área = base × altura = '+a*b+' m².',[2*(a+b),a+b,a*b+1]);}
 case 'pyth':{let t=[[3,4,5],[5,12,13],[8,15,17]][R(0,2)],k=R(1,l+1);return Q('Um triângulo retângulo tem catetos '+t[0]*k+' e '+t[1]*k+'. Qual é a hipotenusa?',t[2]*k,'Pelo teorema de Pitágoras, h² = '+(t[0]*k)**2+' + '+(t[1]*k)**2+' = '+(t[2]*k)**2+'. Logo, h = '+t[2]*k+'.',[(t[0]+t[1])*k,(t[1]-t[0])*k,t[2]*k+1]);}
 case 'angle':{let a=R(20,70),b=R(30,75);return Q('Dois ângulos internos de um triângulo medem '+a+'° e '+b+'°. Qual é o terceiro?',180-a-b,'A soma dos ângulos internos é 180°. Subtraia '+a+'° e '+b+'°.',[a+b,90-a,180-a]);}
 case 'fun':{if(l>1)return Q('f(x) = '+a+'x² + '+b+'\nCalcule f('+x+').',a*x*x+b,'Substitua x por '+x+': '+a+' × '+x*x+' + '+b+' = '+(a*x*x+b)+'.',[a*x+b,a*x*x,a*(x+b)**2]);return Q('f(x) = '+a+'x + '+b+'\nCalcule f('+x+').',a*x+b,'Substitua x por '+x+': '+a+' × '+x+' + '+b+' = '+(a*x+b)+'.',[a+b+x,a*x,a*(x+b)]);}
 case 'expo':return Q(a+'ˣ = '+a**n+'\nQual é x?',n,'Escreva o lado direito como '+a+' elevado a '+n+'. Com bases iguais, os expoentes são iguais.',[n+1,n-1,a]);
 case 'log':return Q('log de '+a**n+' na base '+a+' = ?',n,'O logaritmo é o expoente: '+a+' elevado a '+n+' = '+a**n+'.',[a,n+1,a**n]);
 case 'trig':{let cases=[['sen(30°)','1/2','cateto oposto é metade da hipotenusa.'],['cos(60°)','1/2','cateto adjacente é metade da hipotenusa.'],['sen(45°)','√2/2','catetos iguais em um triângulo retângulo isósceles.'],['cos(30°)','√3/2','razão adjacente/hipotenusa no triângulo 30°-60°-90°.'],['tg(45°)','1','catetos iguais: oposto dividido por adjacente.']];let [p,v,e]=cases[R(0,cases.length-1)];return Q(p+' = ?',v,'Valor notável: '+e,['1/2','√2/2','√3/2','1','0']);}
 case 'rad':{let cases=[[30,'π/6'],[45,'π/4'],[60,'π/3'],[90,'π/2'],[120,'2π/3'],[180,'π']];let [p,v]=cases[R(0,cases.length-1)];return Q('Converta '+p+'° em radianos.',v,'Multiplique por π/180 e simplifique: '+p+'π/180 = '+v+'.',cases.map(c=>c[1]));}
 case 'mean':{let vals=[a,b,c,x];if(l>1&&R(0,1)){let sorted=[...vals].sort((a,b)=>a-b);return Q('Mediana de '+vals.join(', ')+'?',(sorted[1]+sorted[2])/2,'Ordene: '+sorted.join(', ')+'. Faça a média dos dois valores centrais.',[(a+b+c+x)/4,sorted[0],sorted[3]],.5);}return Q('Média de '+vals.join(', ')+'?',(a+b+c+x)/4,'Some todos os quatro valores e divida por 4: '+(a+b+c+x)+'/4 = '+fmt((a+b+c+x)/4)+'.',[a+b+c+x,(a+b)/2,(a+b+c)/3],.25);}
 case 'prob':return Q('Uma urna tem '+a+' bolas verdes e '+b+' azuis. Qual a probabilidade de tirar uma verde?',fract(a,a+b),'Casos favoráveis: '+a+'. Casos possíveis: '+(a+b)+'. P = '+fract(a,a+b)+'.',[fract(b,a+b),fract(a,b),fract(1,a+b),fract(a,a+b+1),fract(a+b-1,a+b)]);
 case 'comb':{let n=R(4,8+l);return Q('De '+n+' pessoas, quantos pares distintos podem ser formados?',n*(n-1)/2,'Escolha duas sem considerar ordem: C('+n+',2) = '+n+' × '+(n-1)+' ÷ 2 = '+n*(n-1)/2+'.',[n*(n-1),n*n,n+1]);}
 case 'lim':{if(l>1)return Q('lim quando x → '+a+' de (x² − '+a*a+')/(x − '+a+')',2*a,'Fatore o numerador: (x − '+a+')(x + '+a+'). Para x diferente de '+a+', simplifique para x + '+a+'. No limite, vale '+2*a+'.',[a,0,a*a]);return Q('lim quando x → '+x+' de ('+a+'x + '+b+')',a*x+b,'A função é contínua. Substitua x por '+x+' e calcule: '+(a*x+b)+'.',[a*x,a+b,x]);}
 case 'der':{let power=R(2,3+l);return Q('Qual é a derivada de f(x) = '+a+'x^'+power+'?',(a*power)+'x^'+(power-1),'Regra da potência: multiplique pelo expoente '+power+' e reduza o expoente em 1. ',[a+'x^'+(power-1),a*power+'x^'+power,a*power+'x^'+(power+1)]);}
 case 'int':{
   let power=R(1,3+l),v=R(2,8),coef=v*(power+1);
   if(l>1&&R(0,1)){
    let a=R(-2,1),b=R(2,4),answer=v*(b**(power+1)-a**(power+1));
    return Q('Calcule a integral definida de '+coef+'x^'+power+' entre x = '+a+' e x = '+b+'.',answer,'Uma primitiva é F(x) = '+v+'x^'+(power+1)+'. F('+b+') − F('+a+') = '+v*b**(power+1)+' − ('+v*a**(power+1)+') = '+answer+'.',[v*b**(power+1),coef*(b-a),-answer,answer+1]);
   }
   return Q('∫ '+coef+'x^'+power+' dx = ?',v+'x^'+(power+1)+' + C','Aumente o expoente para '+(power+1)+' e divida o coeficiente por ele: '+coef+'/'+(power+1)+' = '+v+'. Some a constante C.',[coef+'x^'+(power+1)+' + C',v+'x^'+power+' + C',v+'x^'+(power+1)]);
 }
 case 'vec':{let c=R(1,9),d=R(1,9);return Q('Produto escalar: ('+a+', '+b+') · ('+c+', '+d+')',a*c+b*d,'Multiplique as componentes correspondentes e some: '+a+' × '+c+' + '+b+' × '+d+' = '+(a*c+b*d)+'.',[a+b+c+d,a*d+b*c,a*c*b*d]);}
 case 'mat':return Q('Determinante da matriz\n[ '+a+'   '+b+' ]\n[ '+c+'   '+d+' ]',a*d-b*c,'Para matriz 2×2, det = ad − bc = '+a*d+' − '+b*c+' = '+(a*d-b*c)+'.',[a*d+b*c,b*c-a*d,a*b-c*d]);
 case 'ode':return Q('Qual solução de dy/dx = '+a+'y, com y(0) = '+b+'?',b+'e^('+a+'x)','Separe dy/y = '+a+' dx. Integrando, y = Ce^('+a+'x). Como y(0) = '+b+', C = '+b+'.',[a+'e^('+b+'x)',b+' + '+a+'x',b+'e^(−'+a+'x)',b+'x^'+a]);
 }
 throw Error('Tema desconhecido');
}
