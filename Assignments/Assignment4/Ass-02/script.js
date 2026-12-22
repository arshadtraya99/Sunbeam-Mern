
let task = document.querySelector('#task');
let btn = document.querySelector('#add-btn');

let counter = document.querySelector('#counter');
let completedCounter = document.querySelector('#completed-counter');

let taskList = document.querySelector('#task-list');

let count = 0;
let completed = 0;


// Function to update counters

function updateCounter() {

    counter.textContent = count;
    completedCounter.textContent = completed;

}


// Add Task

btn.addEventListener('click', () => {

    let taskValue = task.value.trim();

    // Prevent empty tasks

    if (taskValue === '') {
        alert('Please enter a task!');
        return;
    }


    // Create task container

    let div = document.createElement('div');

    div.classList.add('task');


    // Create checkbox

    let checkbox = document.createElement('input');

    checkbox.type = 'checkbox';
    checkbox.classList.add('task-checkbox');


    // Create task text

    let taskText = document.createElement('span');

    taskText.textContent = taskValue;


    // Create action buttons container

    let actions = document.createElement('div');

    actions.classList.add('actions');


    // Create Edit button

    let editBtn = document.createElement('button');

    editBtn.textContent = 'Edit';
    editBtn.classList.add('edit-btn');


    // Create Delete button

    let deleteBtn = document.createElement('button');

    deleteBtn.textContent = 'Delete';
    deleteBtn.classList.add('delete-btn');


    // Checkbox functionality

    checkbox.addEventListener('change', () => {

        if (checkbox.checked) {

            div.classList.add('done');
            completed++;

        } else {

            div.classList.remove('done');
            completed--;

        }

        updateCounter();

    });


    // Edit functionality

    editBtn.addEventListener('click', () => {

        let updatedTask = prompt(
            'Enter updated task:',
            taskText.textContent
        );

        if (updatedTask !== null && updatedTask.trim() !== '') {

            taskText.textContent = updatedTask.trim();

        }

    });


    // Delete functionality

    deleteBtn.addEventListener('click', () => {

        // If task is completed, decrease completed count

        if (checkbox.checked) {
            completed--;
        }

        div.remove();

        count--;

        updateCounter();

    });


    // Append elements

    actions.appendChild(editBtn);
    actions.appendChild(deleteBtn);

    div.appendChild(checkbox);
    div.appendChild(taskText);
    div.appendChild(actions);


    // Add task to parent div

    taskList.appendChild(div);


    // Update total count

    count++;

    updateCounter();


    // Clear input

    task.value = '';

});


// Add task when Enter is pressed

task.addEventListener('keydown', (event) => {

    if (event.key === 'Enter') {
        btn.click();
    }

});
