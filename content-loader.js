(function(){
  try{
    var cached = localStorage.getItem('madina-it-content');
    if(cached) window.__MIT = JSON.parse(cached);
  }catch(e){}
  fetch('https://firestore.googleapis.com/v1/projects/madina-it/databases/(default)/documents/content/main?key=AIzaSyAMiEjZdEO_tu9VFOFKwcxyxs1ong7YKnQ')
    .then(function(r){ return r.ok ? r.json() : null; })
    .then(function(doc){
      if(!doc || !doc.fields || !doc.fields.json || !doc.fields.json.stringValue) return;
      var fresh = doc.fields.json.stringValue;
      var old = null;
      try{ old = localStorage.getItem('madina-it-content'); }catch(e){}
      if(fresh !== old){
        try{ localStorage.setItem('madina-it-content', fresh); }catch(e){}
        if(!sessionStorage.getItem('mit-reloaded')){
          sessionStorage.setItem('mit-reloaded','1');
          location.reload();
        }
      }
    }).catch(function(){});
})();
