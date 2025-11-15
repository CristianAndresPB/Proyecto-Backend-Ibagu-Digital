const API = 'http://localhost:3000/api';
let token = '';

document.getElementById('register').onclick = async () => {
  const name = document.getElementById('name').value;
  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;
  const res = await fetch(`${API}/users/register`, {
    method: 'POST',
    headers: {'Content-Type':'application/json'},
    body: JSON.stringify({name,email,password})
  });
  alert((await res.json()).msg || JSON.stringify(await res.json()));
};

document.getElementById('login').onclick = async () => {
  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;
  const res = await fetch(`${API}/users/login`, {
    method: 'POST',
    headers: {'Content-Type':'application/json'},
    body: JSON.stringify({email,password})
  });
  const data = await res.json();
  if (data.token) {
    token = data.token;
    document.getElementById('tokenArea').innerText = 'Token almacenado (en memoria)';
    loadSurveys();
  } else {
    alert(data.msg || 'Error');
  }
};

async function loadSurveys() {
  const res = await fetch(`${API}/surveys`);
  const surveys = await res.json();
  const list = document.getElementById('surveysList');
  list.innerHTML = '';
  surveys.forEach(s => {
    const div = document.createElement('div');
    div.innerHTML = `<strong>${s.question}</strong> <button onclick='showRespond("${s._id}")'>Responder</button> <button onclick='fetchResults("${s._id}")'>Ver resultados</button>`;
    list.appendChild(div);
  });
}

document.getElementById('createSurvey').onclick = async () => {
  const question = document.getElementById('question').value;
  const options = document.getElementById('options').value.split(',').map(s=>s.trim()).filter(Boolean);
  const res = await fetch(`${API}/surveys`, {
    method: 'POST',
    headers: {'Content-Type':'application/json','Authorization': 'Bearer '+token},
    body: JSON.stringify({question,options})
  });
  const data = await res.json();
  if (data._id) { alert('Encuesta creada'); loadSurveys(); } else alert(data.msg||JSON.stringify(data));
};

window.showRespond = async (surveyId) => {
  const res = await fetch(`${API}/surveys`);
  const surveys = await res.json();
  const s = surveys.find(x=>x._id===surveyId);
  const area = document.getElementById('respondArea');
  area.innerHTML = `<h3>${s.question}</h3>` + s.options.map(o=>`<button onclick='submitAnswer("${surveyId}","${o}")'>${o}</button>`).join(' ');
};

window.submitAnswer = async (surveyId, answer) => {
  const res = await fetch(`${API}/responses`, {
    method: 'POST',
    headers: {'Content-Type':'application/json','Authorization': 'Bearer '+token},
    body: JSON.stringify({surveyId,answer})
  });
  const data = await res.json();
  alert(data._id ? 'Respuesta registrada' : data.msg || JSON.stringify(data));
};

window.fetchResults = async (surveyId) => {
  const res = await fetch(`${API}/results/survey/${surveyId}`, {
    headers: {'Authorization': 'Bearer '+token}
  });
  const data = await res.json();
  const area = document.getElementById('resultsArea');
  area.innerHTML = `<pre>${JSON.stringify(data, null, 2)}</pre>`;
};

// initial load
(async ()=>{ await loadSurveys(); })();
