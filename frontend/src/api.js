const API=import.meta.env?.VITE_API_URL||'/api';
const KEY='moneta_token';
let token=sessionStorage.getItem(KEY)||localStorage.getItem(KEY);
let remembered=Boolean(token&&sessionStorage.getItem(KEY)!==token);
export function setToken(value,remember=false){
 const old=token;token=value||null;
 sessionStorage.removeItem(KEY);
 if(old&&localStorage.getItem(KEY)===old)localStorage.removeItem(KEY);
 remembered=Boolean(value&&remember);
 if(value)(remembered?localStorage:sessionStorage).setItem(KEY,value);
}
function endSession(message){setToken(null);window.dispatchEvent(new Event('moneta:unauthorized'));const e=new Error(message||'Your session ended. Please sign in again.');e.status=401;return e;}
window.addEventListener('storage',e=>{if(e.key===KEY&&remembered&&token&&e.newValue!==token){token=null;remembered=false;window.dispatchEvent(new Event('moneta:unauthorized'))}});
const publicAuth=path=>['/auth/login','/auth/register','/auth/google','/auth/google/config'].includes(path);
export async function request(path,{method='GET',body,...options}={}){
 const publicRequest=publicAuth(path),sentToken=publicRequest?null:token;
 if(!publicRequest&&path!=='/health'&&!sentToken)throw endSession();
 let response;try{response=await fetch(API+path,{...options,method,headers:{'Content-Type':'application/json',...(sentToken?{Authorization:'Bearer '+sentToken}:{}),...options.headers},...(body!==undefined?{body:JSON.stringify(body)}:{})})}catch{throw new Error('Could not reach Moneta. Check your connection and try again.')}
 if(!publicRequest&&sentToken!==token)throw new Error('Your session changed. Please try again.');
 if(response.status===204)return null;
 const data=await response.json().catch(()=>({error:'Invalid server response'}));
 if(!response.ok){if(response.status===401&&!publicRequest&&sentToken&&sentToken===token)throw endSession('Your session ended. Please sign in again.');const e=new Error(data.message||data.error||'Request failed ('+response.status+')');e.status=response.status;throw e;}
 return data?.code===0&&Object.prototype.hasOwnProperty.call(data,'data')?data.data:data;
}
export const authToken=()=>token;
