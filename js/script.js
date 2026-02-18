let tasks = [];
let currentFilter = 'all';

const taskInput = document.getElementById('taskInput');
const dateInput = document.getElementById('dateInput');
const errorMsg = document.getElementById('errorMsg');
const taskBody = document.getElementById('taskBody');
const btnAdd = document.getElementById('btnAdd');
const btnDeleteAll = document.getElementById('btnDeleteAll');
const filterButtons = document.querySelectorAll('.btn-filter');


btnAdd.addEventListener('click', addTask);
btnDeleteAll.addEventListener('click', deleteAll);
taskInput.addEventListener('keydown', function (e) {
  if (e.key === 'Enter') addTask();
});

filterButtons.forEach(function (btn) {
  btn.addEventListener('click', function () {
    setFilter(btn.dataset.filter, btn);
  });
});


function addTask() {
  const name = taskInput.value.trim();
  const date = dateInput.value;

  if (!name && !date) {
    showError('⚠ Please enter a task and select a due date.');
    return;
  }
  if (!name) {
    showError('⚠ Task description cannot be empty.');
    return;
  }
  if (!date) {
    showError('⚠ Please select a due date.');
    return;
  }

  clearError();
  tasks.push({
    id: Date.now(),
    name: name,
    date: date,
    status: 'pending'
  });

  taskInput.value = '';
  dateInput.value = '';
  render();
}

// Delete one task
function deleteTask(id) {
  tasks = tasks.filter(function (t) { return t.id !== id; });
  render();
}

// Delete all tasks
function deleteAll() {
  if (tasks.length === 0) return;
  if (confirm('Delete all tasks?')) {
    tasks = [];
    render();
  }
}


function toggleStatus(id) {
  var task = tasks.find(function (t) { return t.id === id; });
  if (task) {
    task.status = task.status === 'pending' ? 'done' : 'pending';
  }
  render();
}


function setFilter(filter, btn) {
  currentFilter = filter;
  filterButtons.forEach(function (b) { b.classList.remove('active'); });
  btn.classList.add('active');
  render();
}

// Format date from yyyy-mm-dd to dd/mm/yyyy
function formatDate(dateStr) {
  if (!dateStr) return '-';
  var parts = dateStr.split('-');
  return parts[2] + '/' + parts[1] + '/' + parts[0];
}


function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}


function showError(msg) {
  errorMsg.textContent = msg;
}

function clearError() {
  errorMsg.textContent = '';
}


function render() {
  var filtered = tasks.filter(function (t) {
    if (currentFilter === 'all') return true;
    return t.status === currentFilter;
  });

  if (filtered.length === 0) {
    taskBody.innerHTML = '<tr class="empty-row"><td colspan="4">No task found</td></tr>';
    return;
  }

  taskBody.innerHTML = filtered.map(function (t) {
    var doneClass = t.status === 'done' ? 'done' : '';
    var badgeLabel = t.status === 'done' ? '✓ Done' : '● Pending';
    return (
      '<tr>' +
        '<td class="task-name ' + doneClass + '">' + escapeHtml(t.name) + '</td>' +
        '<td class="due-date">' + formatDate(t.date) + '</td>' +
        '<td>' +
          '<span class="status-badge ' + t.status + '" onclick="toggleStatus(' + t.id + ')">' +
            badgeLabel +
          '</span>' +
        '</td>' +
        '<td class="actions">' +
          '<button class="btn-delete" onclick="deleteTask(' + t.id + ')">Delete</button>' +
        '</td>' +
      '</tr>'
    );
  }).join('');
}