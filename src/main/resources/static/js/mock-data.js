// Mock data population for wireframe preview
(function(){
  var skills = [
    {id:1,title:'Guitar for beginners',owner:'Alex',summary:'Learn chords and 3 songs',when:'2 days ago',mode:'Online'},
    {id:2,title:'Python: build a web scraper',owner:'Maya',summary:'Requests & BeautifulSoup',when:'3 days ago',mode:'Online'},
    {id:3,title:'Photoshop basics',owner:'Ravi',summary:'Layers and retouching',when:'1 week ago',mode:'In-person'}
  ];

  var requests = [
    {id:1,title:'Looking for Photoshop basics',summary:'Intro to layers and masking',when:'1 day ago'},
    {id:2,title:'Beginners piano lessons',summary:'Read basic notes and song structure',when:'4 days ago'}
  ];

  function addSkillCard(skill){
    var col = document.createElement('div'); col.className='col-md-4 mb-3';
    var card = document.createElement('div'); card.className='card';
    var body = document.createElement('div'); body.className='card-body';
    body.innerHTML = '<h5 class="card-title">'+skill.title+'</h5>'+
      '<p class="card-text small text-muted">Offered by <strong>'+skill.owner+'</strong></p>'+
      '<p class="mb-1">'+skill.summary+'</p>'+
      '<a class="btn btn-sm btn-outline-primary" href="#">View</a>';
    card.appendChild(body); col.appendChild(card);
    return col;
  }

  function populateRecent(){
    var container = document.getElementById('recent-skills');
    if(!container) return;
    container.innerHTML='';
    skills.forEach(function(s){ container.appendChild(addSkillCard(s)); });
  }

  function populateSkillsList(){
    var list = document.getElementById('skills-list');
    if(!list) return;
    list.innerHTML='';
    skills.forEach(function(s){
      var a = document.createElement('a'); a.className='list-group-item list-group-item-action'; a.href='#';
      a.innerHTML = '<div class="d-flex w-100 justify-content-between"><h5 class="mb-1">'+s.title+'</h5><small class="text-muted">'+s.when+'</small></div>'+
        '<p class="mb-1">'+s.summary+'</p><small class="text-muted">Offered by '+s.owner+' • '+s.mode+'</small>';
      list.appendChild(a);
    });
  }

  function populateRequests(){
    var list = document.getElementById('requests-list');
    if(!list) return;
    list.innerHTML='';
    requests.forEach(function(r){
      var a = document.createElement('a'); a.className='list-group-item list-group-item-action'; a.href='#';
      a.innerHTML = '<div class="d-flex w-100 justify-content-between"><h5 class="mb-1">'+r.title+'</h5><small class="text-muted">'+r.when+'</small></div>'+
        '<p class="mb-1">'+r.summary+'</p>';
      list.appendChild(a);
    });
  }

  function populateProfileLists(){
    var ps = document.getElementById('profile-skills');
    if(ps){ ps.innerHTML=''; skills.forEach(function(s){ var li=document.createElement('li'); li.className='list-group-item'; li.textContent = s.title; ps.appendChild(li); }); }
    var pr = document.getElementById('profile-requests');
    if(pr){ pr.innerHTML=''; requests.forEach(function(r){ var li=document.createElement('li'); li.className='list-group-item'; li.textContent = r.title; pr.appendChild(li); }); }
  }

  document.addEventListener('DOMContentLoaded', function(){
    populateRecent(); populateSkillsList(); populateRequests(); populateProfileLists();
  });
})();
