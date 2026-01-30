const input = document.getElementById('taskInput')
const addBtn = document.getElementById('addBtn')
const list = document.getElementById('taskList')
const filterBtns = document.querySelectorAll('.filters button')

let tasks = JSON.parse(localStorage.getItem('tasks')) || []
let filter = 'all'

function saveTasks() {
  localStorage.setItem('tasks', JSON.stringify(tasks))
}

function addTask() {
  if (!input.value.trim()) return

  tasks.push({
    id: Date.now(),
    text: input.value.trim(),
    completed: false
  })

  input.value = ''
  saveTasks()
  renderTasks()
}

function deleteTask(id) {
  tasks = tasks.filter(task => task.id !== id)
  saveTasks()
  renderTasks()
}

function toggleTask(id) {
  const task = tasks.find(t => t.id === id)
  task.completed = !task.completed
  saveTasks()
  renderTasks()
}

function editTask(id) {
  const task = tasks.find(t => t.id === id)
  const newText = prompt('Редактировать задачу', task.text)
  if (newText) {
    task.text = newText
    saveTasks()
    renderTasks()
  }
}

function renderTasks() {
  list.innerHTML = ''

  const filteredTasks = tasks.filter(task => {
    if (filter === 'all') return true
    if (filter === 'active') return !task.completed
    if (filter === 'completed') return task.completed
  })

  filteredTasks.forEach(task => {
    const li = document.createElement('li')
    if (task.completed) li.classList.add('completed')

    const span = document.createElement('span')
    span.textContent = task.text
    span.onclick = () => toggleTask(task.id)

    const actions = document.createElement('div')
    actions.className = 'actions'

    const editBtn = document.createElement('button')
    editBtn.textContent = '✏️'
    editBtn.onclick = () => editTask(task.id)

    const delBtn = document.createElement('button')
    delBtn.textContent = '🗑️'
    delBtn.onclick = () => deleteTask(task.id)

    actions.append(editBtn, delBtn)
    li.append(span, actions)
    list.append(li)
  })
}

addBtn.onclick = addTask

filterBtns.forEach(btn => {
  btn.onclick = () => {
    filterBtns.forEach(b => b.classList.remove('active'))
    btn.classList.add('active')
    filter = btn.dataset.filter
    renderTasks()
  }
})

renderTasks()