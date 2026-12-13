(function(){
  if(location.hash==='#admin'){ location.replace('admin.html'); return; }
  var a=document.createElement('a');
  a.href='admin.html'; a.textContent='অ্যাডমিন প্যানেল';
  a.style.cssText='position:fixed;right:14px;bottom:14px;z-index:9999;background:#0b2a5b;color:#fff;padding:10px 16px;border-radius:999px;font-family:"Hind Siliguri",sans-serif;font-weight:700;font-size:14px;text-decoration:none;box-shadow:0 4px 14px rgba(0,0,0,.25)';
  document.body.appendChild(a);
})();
(function(){
  var firebaseConfig = {"apiKey": "AIzaSyAMiEjZdEO_tu9VFOFKwcxyxs1ong7YKnQ", "authDomain": "madina-it.firebaseapp.com", "projectId": "madina-it", "storageBucket": "madina-it.firebasestorage.app", "messagingSenderId": "665309169519", "appId": "1:665309169519:web:36c51ecc06a17444944a9a"};
  try{
    if(!window.firebase) return;
    if(!firebase.apps.length) firebase.initializeApp(firebaseConfig);
    var db = firebase.firestore();
    var box = document.createElement('section');
    box.style.cssText = 'max-width:720px;margin:40px auto;padding:24px;background:#fff;border:1px solid #dde4f0;border-radius:16px;font-family:"Hind Siliguri",sans-serif;color:#10233f';
    box.innerHTML = '<h2 style="margin:0 0 6px">যোগাযোগ করুন</h2>'
      + '<p style="margin:0 0 14px;color:#5a6b87">আপনার নাম ও মোবাইল নম্বর দিন, আমরা যোগাযোগ করব।</p>'
      + '<label style="display:block;font-weight:600;margin:10px 0 5px">আপনার নাম</label>'
      + '<input id="miName" style="width:100%;padding:12px;border:1px solid #c9d4e8;border-radius:10px;font:inherit" placeholder="নাম">'
      + '<label style="display:block;font-weight:600;margin:10px 0 5px">মোবাইল নম্বর</label>'
      + '<input id="miPhone" type="tel" style="width:100%;padding:12px;border:1px solid #c9d4e8;border-radius:10px;font:inherit" placeholder="01XXXXXXXXX">'
      + '<label style="display:block;font-weight:600;margin:10px 0 5px">কোন প্যাকেজে আগ্রহী?</label>'
      + '<select id="miPackage" style="width:100%;padding:12px;border:1px solid #c9d4e8;border-radius:10px;font:inherit">'
      + '<option>Flagship</option><option>Enterprise</option><option>Growth</option><option>এখনো ঠিক করিনি</option></select>'
      + '<label style="display:block;font-weight:600;margin:10px 0 5px">বার্তা</label>'
      + '<textarea id="miMsg" rows="3" style="width:100%;padding:12px;border:1px solid #c9d4e8;border-radius:10px;font:inherit" placeholder="আপনার দোকান/ব্যবসা সম্পর্কে লিখুন"></textarea>'
      + '<button id="miSend" style="margin-top:16px;background:#0b2a5b;color:#fff;border:0;border-radius:10px;padding:13px 22px;font:inherit;font-weight:700;cursor:pointer">আবেদন পাঠান</button>'
      + '<div id="miStatus" style="margin-top:12px;font-weight:600"></div>';
    document.body.appendChild(box);
    document.getElementById('miSend').onclick = function(){
      var name = document.getElementById('miName').value.trim();
      var phone = document.getElementById('miPhone').value.trim();
      var status = document.getElementById('miStatus');
      if(!name || !phone){ status.textContent = 'নাম ও মোবাইল নম্বর দিন।'; status.style.color = '#c62828'; return; }
      status.textContent = 'পাঠানো হচ্ছে…'; status.style.color = '#10233f';
      db.collection('submissions').add({
        type: 'যোগাযোগ', name: name, phone: phone,
        package: document.getElementById('miPackage').value,
        message: document.getElementById('miMsg').value.trim(),
        createdAt: firebase.firestore.FieldValue.serverTimestamp()
      }).then(function(){
        status.textContent = 'ধন্যবাদ! আপনার আবেদন পৌঁছেছে, আমরা যোগাযোগ করব।';
        status.style.color = '#1b7a3d';
        document.getElementById('miName').value = '';
        document.getElementById('miPhone').value = '';
        document.getElementById('miMsg').value = '';
      }).catch(function(){
        status.textContent = 'পাঠানো হয়নি, আবার চেষ্টা করুন।';
        status.style.color = '#c62828';
      });
    };
  }catch(e){}
})();
