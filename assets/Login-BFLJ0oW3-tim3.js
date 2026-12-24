import{E as e,O as t,W as n,mt as r,pt as i}from"./main-B7Ot0sTp-tim3.js";var a=r(i(),1),o=n();function s({close,done}){
const [message,error]=a.useState(''),[busy,loading]=a.useState(false),input=a.useRef(null),lock=a.useRef(false)
const h=o.jsx
async function enter(code){
 if(lock.current)return
 const value=code.trim().toUpperCase()
 if(![8,12].includes(value.replace(/[^\p{L}\d]/gu,'').length)){
  error('Введи 8 символов для ученика или 12 для учителя.');input.current?.focus();return
 }
 lock.current=true;loading(true);error('')
 try{
  const result=await t('/api/auth',{code:value})
  await done(result.kind)
 }catch(e){error(e.message||'Не удалось открыть кабинет. Попробуй ещё раз.')}
 finally{lock.current=false;loading(false)}
}
return h(e,{title:'Вход по коду',close:()=>{if(!lock.current)close()},children:o.jsxs('form',{className:'login',noValidate:true,onSubmit:e=>{e.preventDefault();enter(input.current.value)},children:[
 o.jsxs('label',{children:['Код с карточки',h('input',{ref:input,autoFocus:true,readOnly:busy,onInput:()=>error(''),maxLength:24,placeholder:'АВ27-КМ4Х',autoComplete:'off',autoCapitalize:'characters',spellCheck:false,'aria-invalid':!!message,'aria-describedby':'login-note'})]}),
 h('p',{id:'login-note',role:message?'alert':'status',className:message?'bad':'',children:message||(busy?'Проверяем код и загружаем кабинет…':'Введи код с карточки. Дефис можно пропустить.')}),
 h('button',{type:'submit',className:'cta',disabled:busy,onClick:e=>{e.preventDefault();enter(input.current.value)},children:busy?'Проверяем…':'Войти'}),
]})})}
export{s as t};