import type { Question, Rule } from './model';
const pick = (min:number,max:number) => Math.floor(Math.random()*(max-min+1))+min;
const rounded=(n:number)=> Math.round(n*1e8)/1e8;
export function calculate(expression:string):number {
 // A closed arithmetic grammar, never eval or dynamic code.
 const tokens=expression.match(/\d+(?:\.\d+)?|[()+\-*/^]|sqrt|gcd|lcm|,/g) ?? [];
 if(tokens.join('')!==expression.replace(/\s/g,'')) throw new Error('عملية غير مدعومة');
 let pos=0;
 const atom=():number=>{const t=tokens[pos++];if(t==='-')return -atom();if(t==='+')return atom();if(t==='('){const n=sum();if(tokens[pos++]!==')')throw new Error('أقواس غير صحيحة');return n;}if(t==='sqrt'||t==='gcd'||t==='lcm'){if(tokens[pos++]!=='(')throw new Error('عملية غير صحيحة');const a=sum();let b=0;if(t!=='sqrt'){if(tokens[pos++]!==',')throw new Error('عملية غير صحيحة');b=sum();}if(tokens[pos++]!==')')throw new Error('أقواس غير صحيحة');if(t==='sqrt')return Math.sqrt(a);let x=Math.abs(a),y=Math.abs(b);while(y){const z=x%y;x=y;y=z;}return t==='gcd'?x:Math.abs(a*b)/x;}if(!t||!/^\d/.test(t))throw new Error('قيمة غير صحيحة');return Number(t);};
 const power=():number=>{let a=atom();if(tokens[pos]==='^'){pos++;a=a**power();}return a;};
 const product=():number=>{let a=power();while(tokens[pos]==='*'||tokens[pos]==='/'){const op=tokens[pos++];const b=power();a=op==='*'?a*b:a/b;}return a;};
 const sum=():number=>{let a=product();while(tokens[pos]==='+'||tokens[pos]==='-'){const op=tokens[pos++];const b=product();a=op==='+'?a+b:a-b;}return a;};
 const value=sum();if(pos!==tokens.length||!Number.isFinite(value))throw new Error('نتيجة غير صحيحة');return rounded(value);
}
function template(kind:Rule['kind']) {
 const a=pick(2,18),b=pick(2,12),n=pick(3,15),x=pick(2,7),y=pick(2,5);
 let expression='',text='',steps='';
 switch(kind){
 case 'signs': {const c=-a,d=pick(0,1)?b:-b;expression=`(${c})+(${d})`;text=`أوجد قيمة: (${c}) + (${d})`;steps='إذا اتفقت الإشارتان نجمع ونحافظ على الإشارة، وإذا اختلفتا نطرح ونضع إشارة العدد الأكبر قيمة مطلقة.';break;}
 case 'smart_sum':expression=`${a}+${100-a}+${b}+${100-b}`;text=`أوجد قيمة: ${a} + ${b} + ${100-a} + ${100-b}`;steps=`نجمع ${a} مع ${100-a} لنحصل على 100، و${b} مع ${100-b} لنحصل على 100، ثم نجمع المجموعين.`;break;
 case 'repeated_sum':expression=`${a}*${n}`;text=`ما ناتج جمع العدد ${a} مكرراً ${n} مرة؟`;steps=`نضرب أحد الأعداد في عدد مرات تكراره: ${a} × ${n}.`;break;
 case 'factor':expression=`${a}*${b}+${a}*${n}`;text=`أوجد قيمة: ${a} × ${b} + ${a} × ${n}`;steps=`نأخذ العامل المشترك ${a} فيصبح ${a} × (${b} + ${n}).`;break;
 case 'consecutive_sum':expression=`${n}*(${n}+1)/2`;text=`ما مجموع الأعداد الصحيحة من 1 إلى ${n}؟`;steps=`نطبق: العدد الأخير × (العدد الأخير + 1) ÷ 2 = ${n} × ${n+1} ÷ 2.`;break;
 case 'odd_sum':expression=`${n}^2`;text=`ما مجموع أول ${n} عدداً فردياً موجباً؟`;steps=`مجموع أول ${n} عدداً فردياً = مربع عددها = ${n}².`;break;
 case 'even_sum':expression=`${n}*(${n}+1)`;text=`ما مجموع أول ${n} عدداً زوجياً موجباً؟`;steps=`نطبق عدد الأعداد × (عدد الأعداد + 1) = ${n} × ${n+1}.`;break;
 case 'count':expression=`${a+n}-${a}+1`;text=`كم عدداً صحيحاً يوجد من ${a} إلى ${a+n} شاملاً الطرفين؟`;steps='عدد الأعداد = الأخير − الأول + 1.';break;
 case 'divisibility':expression=`${b}*${a}`;text=`أي الأعداد التالية يقبل القسمة على ${b} دون باقٍ؟`;steps=`نختبر قابلية القسمة؛ العدد ${b*a} = ${b} × ${a}، ولذلك باقي قسمته على ${b} يساوي صفراً.`;break;
 case 'remainder':expression=`${b*a+1}-${b}*${a}`;text=`ما باقي قسمة ${b*a+1} على ${b}؟`;steps=`${b*a+1} = ${b} × ${a} + 1، فيكون الباقي 1.`;break;
 case 'units':expression=`${(a*b)%10}`;text=`ما رقم الآحاد في حاصل ضرب ${a} × ${b}؟`;steps=`نضرب آحاد العددين، ثم نأخذ رقم الآحاد من الناتج ${a*b}.`;break;
 case 'fraction_add':expression=`${a}/${n}+${b}/${n}`;text=`أوجد قيمة: (${a}/${n}) + (${b}/${n})`;steps=`المقام موحد؛ نجمع البسطين ونحافظ على المقام: (${a}+${b})/${n}، ثم نبسط.`;break;
 case 'fraction_multiply':expression=`${a}/${n}*${b}/${a}`;text=`أوجد قيمة: (${a}/${n}) × (${b}/${a})`;steps=`نختصر العامل ${a} من البسط والمقام، ثم نضرب البسطين والمقامين ليصبح ${b}/${n}.`;break;
 case 'fraction_divide':expression=`(${a}/${n})/(${b}/${n})`;text=`أوجد قيمة: (${a}/${n}) ÷ (${b}/${n})`;steps=`نحول القسمة إلى ضرب في مقلوب الكسر الثاني: (${a}/${n}) × (${n}/${b}) = ${a}/${b}.`;break;
 case 'fraction_equation':expression=`${a}*${n}`;text=`إذا كان س/${n} = ${a}، فما قيمة س؟`;steps=`نضرب الطرفين في المقام ${n}، فيصبح س = ${a} × ${n}.`;break;
 case 'decimal_add':expression=`${a}/10+${b}/100`;text=`أوجد قيمة: ${(a/10).toFixed(1)} + ${(b/100).toFixed(2)}`;steps='نرتب الفواصل تحت بعضها ونضيف الأصفار لتوحيد المنازل، ثم نجمع.';break;
 case 'decimal_multiply':expression=`${a}/10*${b}/10`;text=`أوجد قيمة: ${(a/10).toFixed(1)} × ${(b/10).toFixed(1)}`;steps=`نضرب دون الفواصل: ${a} × ${b} = ${a*b}، ثم نضع الفاصلة بعد منزلتين من اليمين.`;break;
 case 'decimal_divide':expression=`(${a*b}/10)/(${b}/10)`;text=`أوجد قيمة: ${(a*b/10).toFixed(1)} ÷ ${(b/10).toFixed(1)}`;steps=`نضرب المقسوم والمقسوم عليه في 10 لإزالة الفواصل، فتصبح ${a*b} ÷ ${b}.`;break;
 case 'power_multiply':expression=`${x}^${y}*${x}^2`;text=`أوجد قيمة: ${x}^${y} × ${x}^2`;steps=`عند ضرب قوتين لهما نفس الأساس نجمع الأسس: ${x}^(${y}+2) = ${x}^${y+2}.`;break;
 case 'power_divide':expression=`${x}^${y+2}/${x}^${y}`;text=`أوجد قيمة: ${x}^${y+2} ÷ ${x}^${y}`;steps=`عند قسمة قوتين لهما نفس الأساس نطرح الأسس: ${x}^(${y+2}−${y}) = ${x}².`;break;
 case 'power_power':expression=`(${x}^2)^${y}`;text=`أوجد قيمة: (${x}^2)^${y}`;steps=`قوة القوة تساوي ضرب الأسس: ${x}^(2 × ${y}).`;break;
 case 'power_equation':expression=`${y}`;text=`إذا كان ${x}^س = ${x**y}، فما قيمة س؟`;steps=`نوحد الأساس: ${x**y} = ${x}^${y}، ثم نساوي الأسس: س = ${y}.`;break;
 case 'power_negative':expression=`${x}^(-2)`;text=`أوجد قيمة: ${x}^(-2)`;steps=`الأس السالب يقلب العدد: ${x}^(-2) = 1/${x}² = 1/${x*x}.`;break;
 case 'root':expression=`sqrt(${a*a})`;text=`أوجد قيمة: √(${a*a})`;steps=`نكتب العدد ${a*a} = ${a} × ${a}، ثم نأخذ جذره التربيعي الموجب.`;break;
 case 'root_add':expression=`sqrt(${a*a})+sqrt(${b*b})`;text=`أوجد قيمة: √(${a*a}) + √(${b*b})`;steps=`نحسب كل جذر أولاً: √${a*a} = ${a}، و√${b*b} = ${b}، ثم نجمع.`;break;
 case 'root_simplify':expression=`sqrt(${a*a*b*b})`;text=`أوجد قيمة: √(${a*a} × ${b*b})`;steps=`نحلل إلى مربعات كاملة ثم نخرجها من الجذر: ${a} × ${b}.`;break;
 case 'difference_squares':expression=`(${a+b})^2-${a}^2`;text=`أوجد قيمة: ${a+b}² − ${a}²`;steps=`فرق مربعين = (الأول − الثاني) × (الأول + الثاني) = (${a+b}−${a}) × (${a+b}+${a}).`;break;
 case 'gcd':expression=`gcd(${a*b},${a*(b+1)})`;text=`ما القاسم المشترك الأكبر للعددين ${a*b} و${a*(b+1)}؟`;steps=`نحلل العددين إلى عواملهما الأولية ونأخذ العوامل المشتركة بأصغر أسسها؛ العامل المشترك هو ${a}.`;break;
 case 'lcm':expression=`lcm(${a*b},${a*(b+1)})`;text=`ما المضاعف المشترك الأصغر للعددين ${a*b} و${a*(b+1)}؟`;steps=`نحلل العددين ونأخذ العوامل بأكبر أسسها. حاصل الضرب ÷ القاسم المشترك الأكبر = ${a*b} × ${a*(b+1)} ÷ ${a}.`;break;
 case 'equation':expression=`${a}`;text=`إذا كان ${b} × س + ${n} = ${b*a+n}، فما قيمة س؟`;steps=`ننقل ${n} إلى الطرف الآخر بالطرح ثم نقسم على ${b}: س = (${b*a+n} − ${n}) ÷ ${b}.`;break;
 default:throw new Error('هذه القاعدة لا تملك قالباً حسابياً موثقاً بعد. راجع القالب من إدارة الكتاب.');
 }
 return {expression,text,steps};
}
export function generateQuestion(rule:Rule):Question {
 if(!rule.approved||!rule.example.trim()||!rule.solution.trim())throw new Error('اعتمد القاعدة ومثالها وطريقة حلها أولاً.');
 const t=template(rule.kind),answer=calculate(t.expression);
 let values:number[];
 if(rule.kind==='divisibility') { const match=t.text.match(/على (\d+)/);const d=Number(match?.[1]);values=[answer,answer+1,answer-1,answer+d+1]; }
 else {const delta=answer>50?pick(1,9):answer>1?1:0.1;values=[answer,rounded(answer+delta),rounded(answer-delta),rounded(answer+2*delta)];}
 values.sort(()=>Math.random()-.5);
 const options=values.map(String),correct=values.indexOf(answer);
 const q={id:crypto.randomUUID(),ruleId:rule.id,ruleNumber:rule.number,ruleTitle:rule.title,text:t.text,options,correct,solution:`${t.steps}\nالناتج النهائي: ${answer}`,original:rule.example,sourceMethod:rule.solution,page:rule.page,expression:t.expression,answer};
 if(!validateQuestion(q))throw new Error('استُبعد سؤال لم يجتز التحقق الحسابي.');return q;
}
export function validateQuestion(q:Question){try {return q.options.length===4&&new Set(q.options).size===4&&q.correct>=0&&q.correct<4&&calculate(q.expression)===q.answer&&Number(q.options[q.correct])===q.answer&&q.options.filter(o=>Number(o)===q.answer).length===1&&!!q.sourceMethod.trim();}catch{return false;}}
export function grade(questions:Question[],answers:Record<string,number>){return questions.filter(q=>answers[q.id]===q.correct).length;}
export function generateBatch(rules:Rule[],counts:Record<string,number>,previous:string[]=[]){const out:Question[]=[];const seen=new Set(previous);for(const rule of rules){const count=counts[rule.id]??0;for(let i=0;i<count;i++){let question:Question|undefined;for(let k=0;k<100;k++){const candidate=generateQuestion(rule);if(!seen.has(candidate.text)){question=candidate;break;}}if(!question)throw new Error(`تعذر توفير ${count} أسئلة مختلفة للقاعدة ${rule.number}. قلل العدد أو أضف أمثلة وقوالب جديدة.`);seen.add(question.text);out.push(question);}}if(!out.length)throw new Error('اختر قواعد معتمدة وعدد أسئلة أكبر من صفر.');return out;}
