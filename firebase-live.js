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
    function loadRecords(){
      return db.collection('records').get().then(function(snap){
        var remote=[];snap.forEach(function(doc){var r=doc.data();r.id=doc.id;remote.push(r)});
        try{localStorage.setItem('proyan_remote_records',JSON.stringify(remote))}catch(e){}
        if(window.__paMergeRemote)window.__paMergeRemote(remote);
      }).catch(function(){});
    }
    loadRecords();
    var auth=firebase.auth();
    function isAdminUser(u){return !!(u&&u.email&&u.email.toLowerCase()==='kamrulsumon04@gmail.com')}
    // admin does not need the family request fields
    auth.onAuthStateChanged(function(u){
      var admin=isAdminUser(u);
      ['sFamName','sPhone'].forEach(function(i){var el=document.getElementById(i);if(el)el.required=!admin});
    });
    window.__paSubmit=function(o,editId){
      var now=firebase.firestore.FieldValue.serverTimestamp();
      if(isAdminUser(auth.currentUser)){
        // records are publicly readable: keep family and payment details out
        var rec=Object.assign({},o);
        ['id','status','phone','trx','famName','famRel','consent'].forEach(function(k){delete rec[k]});
        rec.status='approved';rec.updatedAt=now;
        var p=editId!=null?db.collection('records').doc(String(editId)).set(rec,{merge:true}):db.collection('records').add(Object.assign(rec,{createdAt:now}));
        return p.then(loadRecords).then(function(){return true});
      }
      var lines=[];
      Object.keys(o).forEach(function(k){if(['id','status','photo','pub','consent'].indexOf(k)<0&&o[k])lines.push(k+': '+o[k])});
      return db.collection('submissions').add({type:'মৃত্যুর তথ্য জমা',name:o.name,phone:o.phone,message:lines.join('\n'),createdAt:now}).then(function(){return false});
    };
  }catch(e){}
})();
