

let addTask = document.querySelector('.right_nav');
let form_window = document.querySelector('.all_content');
let submitInput = document.querySelector("form");
let overlay = document.querySelector('.overlay');

let btnMood = 'add';
let indexOfproduct



let submit = document.getElementById('submit')


// addTask.addEventListener('click', function () {

// });
// HideShowForm()
function HideShowForm() {
    form_window.classList.add('show')
    overlay.classList.add('show')
    // console.log(true);

}


// hide the form when user click anywhere excpet the form and right navv 
document.addEventListener('click', function (e) {
    if (!e.target.closest('.all_content') && !e.target.closest('.right_nav') && !e.target.closest('.card')) {
        showHideForm()
    }
})

// hide add task window
function showHideForm() {
    form_window.classList.remove('show');
    overlay.classList.remove('show');
}




// show and hide of other pages...

let pages = {
    home: document.querySelector('.Home'),
    important: document.querySelector('.important'),
    planned: document.querySelector('.planned'),
    allTasksIcon: document.querySelector('.allTasks'),

};

let sections = {
    HomeSection: document.getElementById('HomeSection'),
    important: document.getElementById('importantSection'),
    planned: document.getElementById('planned'),
    allTasksIcon: document.getElementById('AllTasks'),

}

// show and hide another page 
function showAnotherPage(pageName) {
    for (let key in sections) {
        sections[key].style.display = 'none';

    }

    sections[pageName].style.display = 'flex';


    // handel width after select 
    let container = document.querySelectorAll('.containerSections');
    container.forEach(ele => {
        ele.style.width = '100%'
    })
}

pages.home.addEventListener('click', () => showAnotherPage('HomeSection'))

pages.important.addEventListener('click', () => {
    showAnotherPage('important');
    // important tasks ==> filterd
    addImportantTasks()
    console.log(true);

})

pages.planned.addEventListener('click', () => showAnotherPage('planned'));
pages.allTasksIcon.addEventListener('click', () => showAnotherPage('allTasksIcon'));


//To get the value of the priority  
let selectedButton = null;
let btns = document.querySelectorAll('.priority-option');
btns.forEach(button => {
    button.addEventListener('click', () => {
        selectedButton = button.dataset;
        // selectedButton.classList

        // to color them 
        btns.forEach(btn => btn.classList.remove('add'))
        button.classList.add('add');
    });

});


// main stored date ....
//  -id
//  -title
//  -des 
//  -due date 
//  -priority 
//  -status 


let taskAdded = document.querySelector('.taskAdded');


let titleName = document.querySelector('.titleName');
let description = document.getElementById('description');
let createdAt = document.querySelector('.createdAt')
let taskStatus = document.querySelector('select[name="status"]');
// console.log(titleName, description, priority, taskStatus);


// create
taskAdded.classList.remove('active')

let allTasks = []
submitInput.onsubmit = function (e) {
    e.preventDefault()

    // show and hide task added after submittion done 
    taskAdded.classList.add('active');
    setTimeout(() => {
        taskAdded.classList.remove('active')
    }, 3000)

    let taskDeteils = {
        id: Date.now(),
        taskName: titleName.value,
        taskDescription: description.value || 'Without descripiton',
        dueDate: createdAt.value,
        selected_priority: selectedButton || 'low' /*default*/,
        selected_status: taskStatus.value,
        isImportant: false,
        isCompleted: false,

    }

    if (btnMood == 'add') {
        allTasks.push(taskDeteils);
    } else {
        // update 
        // old object  = new object  ====> updateddd
        allTasks[indexOfproduct] = taskDeteils;
        submit.value = 'Add new task';
        submit.style.background = '#22c55e';
        btnMood = 'add'
    }

    showHideForm() // To hide form after insert
    updateProgressBar()
    displaying()


    console.log(allTasks);
    console.log(taskDeteils);
}



let main_tasks = document.querySelector('.main_tasks')
// read


function displaying() {
    let item = '';

    for (let i = 0; i < allTasks.length; i++) {
        item += `
        <div class="card" onclick = "UpdateProduct(${i})">
            <div>           
            <!--To prevent deletion of checked box after add a new task  -->
                <input type="checkbox" ${allTasks[i].isCompleted ? 'checked' : ''}>
                <div>
                    <h1 id = "h">${allTasks[i].taskName}</h1>
                    <div>
                        <p>${allTasks[i].taskDescription}</p>
                        <div>
                            <i class="fa-regular fa-calendar-check"></i>
                            <p>${allTasks[i].dueDate}</p>
                        </div>
                    </div>
                </div>
            </div>
            <i class="fa-regular fa-star star " ></i>
        </div><!--card-->
`
    }
    main_tasks.innerHTML = item
    clearInputs()
    // completedTasks()

    // escipially for important tasks 
    let star = document.querySelectorAll('.star');
    star.forEach((ele, i) => {
        ele.addEventListener('click', () => {
            // (array)    (key on obj)    reverse value (true ,false)
            allTasks[i].isImportant = !allTasks[i].isImportant;
            ele.classList.toggle('marked');

        })
    })



    // escipially for checkBox is completed or not
    let checkBoxes = document.querySelectorAll('input[type="checkbox"]');
    checkBoxes.forEach((checkBox, i) => {
        let card = checkBox.closest('.card');
        let headerCard = card.querySelector('h1');

        checkBox.addEventListener('click', function () {
            //  when check ==> updt state of is completed
            allTasks[i].isCompleted = checkBox.checked;
            let test = allTasks[i].isCompleted;
            console.log(test);

            if (checkBox.checked) {
                // line through header 
                headerCard.classList.toggle('active');

            } else {
                headerCard.classList.remove('active')
                // allTasks[i].isCompleted = ;
            }
            updateProgressBar()
        })
    })


    // escipially for update product funciton
    let cards = document.querySelectorAll('.card');
    cards.forEach(card =>
        card.addEventListener('click', function (e) {
            if (e.target.tagName === 'INPUT' && e.target.type === 'checkbox' || e.target.tagName === "I") {
                return;
            }

            console.log('Open form for edit');
            HideShowForm();
        })
    );


}





let cards = document.querySelectorAll('.card')
function UpdateProduct(index) {

    // for testing
    console.log(`clicked card ${index}`);

    selectedButton = allTasks[index].selectedButton
    titleName.value = allTasks[index].taskName
    description.value = allTasks[index].taskDescription
    createdAt.value = allTasks[index].dueDate
    taskStatus.value = allTasks[index].selected_status

    submit.value = 'update';
    submit.style.background = 'orange';

    //main functionality of update  
    btnMood = 'update';
    indexOfproduct = index;



    // to save the state of priority

    selectedButton = allTasks[index].selected_priority;

    // let btns = document.querySelectorAll('.priority-option') ==> recalled in the above
    btns.forEach(btn => {
        btn.classList.remove('add');
        // if seletctd btn  have a value in html ==> low med heigh  ==> data-priority
        if (btn.dataset === selectedButton) {
            // if color exist ==> add it 
            btn.classList.add('add');
        }
    })

}




/* add started(important cards to important section and display themm )  */

let containerImportant_tasks = document.querySelector('.Important_tasks');

addImportantTasks()
function addImportantTasks() {


    let ImportantTasks = allTasks.filter(task => task.isImportant === true)

    let importantTask = '';
    for (let i = 0; i < ImportantTasks.length; i++) {
        importantTask += `
        <div class="card">
            <div>
                <input type="checkbox" name="" id="">
                <div>
                    <h1>${ImportantTasks[i].taskName}</h1>
                    <div>
                        <p>${ImportantTasks[i].taskDescription}</p>
                        <div>
                            <i class="fa-regular fa-calendar-check"></i>
                            <p>${ImportantTasks[i].dueDate}</p>
                        </div>
                    </div>
                </div>
            </div>
            <i class="fa-regular fa-star star "></i>
        </div><!--card-->`
    };
    containerImportant_tasks.innerHTML = importantTask;

}

// function deleteImportantTask(e){
    
    
//     console.log(true);
//         // delet singel item 
//             allTasks = allTasks.filter(task => !task.isImportant);
//         displaying()

    
// }


updateProgressBar()
function updateProgressBar() {
    let totalTasks = allTasks.length;
    let tasksDone = allTasks.filter(task => task.isCompleted === true).length;


    let progText = document.querySelector('.progText');
    let progBar = document.querySelector('.progress_bar');


    let percentage = (tasksDone / totalTasks) * 100
    progText.textContent = `${tasksDone} of ${totalTasks} are Completed `;
    progBar.style.width = `${percentage}%`;

    if (totalTasks === 0) {
        progText.innerHTML = "no tasks yet";
        progBar.style.width = '0';
        setInterval(() => {
            let x = Math.random() * 255;
            let y = Math.random() * 255;
            let z = Math.random() * 255;

            progBar.style.background = `rgba(${x}, ${y}, ${z}, 0.9)`;

        }, 1000)

    }


    // if i wanna do  some rates of colors in the fauture ...

    // if(percentage <= 25){
    //     progBar.style.background = '#e74c3c';

    // }else if(percentage <= 50){
    //     progBar.style.background = '#f39c12';
    // }else if(percentage<75){
    //     progBar.style.background = '#f1c40f';
    // }else if(percentage<100){
    //     progBar.style.background = '#2ecc71';
}





function clearInputs() {
    titleName.value = ''
    description.value = ''
    createdAt.value = ''
    taskStatus.value = ''

    // priority
    selectedButton = null
    btns.forEach(btn => btn.classList.remove('add'))
}








