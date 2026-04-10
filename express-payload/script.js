const res=document.getElementById('res');
function run(){
  const txt=document.getElementById('input').value||'';
  const items=parseFloat(document.getElementById('items').value||'0');
  const lines = txt ? txt.split('\n').length : 0;
  const total = (lines + items).toFixed(2);
  res.innerText = 'Processed: ' + total;
}