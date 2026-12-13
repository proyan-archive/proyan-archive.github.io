(function(){
  if(location.hash==='#admin'){ location.replace('admin.html'); return; }
  var a=document.createElement('a');
  a.href='admin.html'; a.textContent='প্রয়াণ আর্কাইভ';
  a.style.cssText='position:fixed;right:14px;bottom:14px;z-index:99999;background:#f5c542;color:#0b2230;padding:12px 20px;border-radius:999px;font-family:sans-serif;font-weight:800;font-size:15px;text-decoration:none;box-shadow:0 4px 16px rgba(0,0,0,.35)';
  document.body.appendChild(a);
  try{
    var firebaseConfig = {"apiKey": "AIzaSyBPn_KucYf-1wZfCo5IbuTSf6Q9aJBK7ZY", "authDomain": "proyan-archive.firebaseapp.com", "projectId": "proyan-archive", "storageBucket": "proyan-archive.firebasestorage.app", "messagingSenderId": "807365035999", "appId": "1:807365035999:web:132e87b6d511adc7bae66a"};
    if(!window.firebase) return;
    if(!firebase.apps.length) firebase.initializeApp(firebaseConfig);
    var db=firebase.firestore();
    db.collection('records').get().then(function(snap){
      var remote=[];snap.forEach(function(doc){var r=doc.data();r.id=doc.id;remote.push(r)});
      try{localStorage.setItem('proyan_remote_records',JSON.stringify(remote))}catch(e){}
      if(remote.length&&window.__paMergeRemote)window.__paMergeRemote(remote);
    }).catch(function(){});
    var form=document.getElementById('subForm');
    if(form){
      form.addEventListener('submit',function(){
        var data={type:'মৃত্যুর তথ্য জমা',createdAt:firebase.firestore.FieldValue.serverTimestamp()};
        var fd=new FormData(form);
        fd.forEach(function(v,k){ if(typeof v==='string'&&v.trim()) data[k]=v.trim(); });
        // readable summary from named inputs
        var parts=[];
        form.querySelectorAll('input,select,textarea').forEach(function(el){
          if(el.value&&el.value.trim()&&el.type!=='file'&&el.type!=='checkbox') parts.push((el.name||el.id||'')+': '+el.value.trim());
        });
        data.name=data.name||parts[0]||'নতুন তথ্য';
        data.message=parts.join('\n');
        db.collection('submissions').add(data).catch(function(){});
      });
    }
  }catch(e){}
})();
