const formsubmit = document.getElementById('formsubmit');
const Title = document.getElementById('Title');
const userid = document.getElementById('userid');
const complited = document.getElementById('complited');
const addbtn = document.getElementById('addbtn');
const updatebtn = document.getElementById('updatebtn');
const postcontainer = document.getElementById('postcontainer');

BASE_URL = 'https://jsonplaceholder.typicode.com'
POST_URL = `${BASE_URL}/todos`

function createcards(arr){

    let result ='';
    for(let i=arr.length-1; i>=0; i--){

        result += ` <div class="col-md-6" id="${arr[i].id}">
             <div class="card">
                <div class="card-header"><h3>${arr[i].userId}</h3></div>
                <div class="card-body">
                <p>${arr[i].title}</p>
                <p>${arr[i].completed}</p>
                </div>
                <div class="card-footer d-flex justify-content-between">

                     <button type="button" onclick="onedit(this)" class="btn btn-success">Edit</button>
                    <button type="button" onclick="onremove(this)" class="btn btn-danger">Remove</button>
                </div>
             </div>
        </div>`
    }
    postcontainer.innerHTML = result;
}



function fetchdata (){
    let xhr = new XMLHttpRequest();

    xhr.open("GET",POST_URL,true);

    xhr.send();

    xhr.onload = function (){
    if(xhr.status >=200 && xhr.status <=299){
     
        let postarr = (JSON.parse(xhr.response))
        createcards(postarr)

    }
}

}
fetchdata()

function onsubmit (eve){
eve.preventDefault();


let postobj = {
    title : Title.value,
    userId : userid.value,
    completed : complited.value

}
console.log(postobj)

let xhr = new XMLHttpRequest();

xhr.open("POST",POST_URL,true)

xhr.send(JSON.stringify(postobj))

xhr.onload = function(){
    if(xhr.status >= 200 && xhr.status <= 299){

   let res = JSON.parse(xhr.response)

    let col = document.createElement('div')
    col.className = "col-md-6"
    col.id = res.id

    col.innerHTML = ` <div class="card">
                <div class="card-header"><h3>${postobj.userId}</h3></div>
                <div class="card-body">
                <p>${postobj.title}</p>
                <p>${postobj.completed}</p>
                </div>
                <div class="card-footer d-flex justify-content-between">

                     <button type="button" onclick="onedit(this)" class="btn btn-success">Edit</button>
                    <button type="button" onclick="onremove(this)" class="btn btn-danger">Remove</button>
                </div>
             </div>`

        postcontainer.prepend(col) 
        formsubmit.reset()
    }
}
}


function onedit(ele){

    let EDIT_ID = ele.closest('.col-md-6').id

    let EDIT_URL = `${BASE_URL}/todos/${EDIT_ID}`

    localStorage.setItem('EDIT_ID',EDIT_ID)

    let xhr = new XMLHttpRequest();

    xhr.open("GET",EDIT_URL,true)

    xhr.send(null);

    xhr.onload = function(){
        if(xhr.status >=200 && xhr.status <=299){

  let editobj = JSON.parse(xhr.response)

    Title.value = editobj.title;
    userid.value = editobj.userId;
    complited.value = editobj.completed;
  
  updatebtn.classList.remove('d-none')
  addbtn.classList.add('d-none')
        }
    }
}


function onupdate(eve){

 eve.preventDefault();

let UPDATE_ID = localStorage.getItem('EDIT_ID')
localStorage.removeItem('EDIT_ID')

let UPDATE_URL = `${BASE_URL}/todos/${UPDATE_ID}`

let UPDATED_OBJ ={
    title : Title.value,
    userId : userid.value,
    completed : complited.value,
    id :UPDATE_ID
}

let xhr = new XMLHttpRequest();

xhr.open("PATCH",UPDATE_URL,true)

xhr.send(JSON.stringify(UPDATED_OBJ));

xhr.onload = function (){
    if(xhr.status >=200 && xhr.status <=299){

          let card = document.getElementById(UPDATE_ID)

          card.querySelector('.card-header h3').innerText = UPDATED_OBJ.userId

          let para = card.querySelectorAll('.card-body p')

          para[0].innerText = UPDATED_OBJ.title
          para[1].innerText = UPDATED_OBJ.completed

          updatebtn.classList.add('d-none')
          addbtn.classList.remove('d-none')

          formsubmit.reset();
    }
}

}


function onremove(ele){

const REMOVE_ID = ele.closest('.col-md-6').id
const REMOVE_URL = `${BASE_URL}/todos/${REMOVE_ID}`

let getconfirm = confirm(`Are you sure to remove ${REMOVE_ID} item`)

if(getconfirm){

    let xhr = new XMLHttpRequest();

    xhr.open("DELETE",REMOVE_URL,true)
    xhr.send();
    
        xhr.onload = function (){
            if(xhr.status >= 200 && xhr.status <= 299){

                ele.closest('.col-md-6').remove()

            }
        }
}
}

updatebtn.addEventListener('click',onupdate);
formsubmit.addEventListener('submit',onsubmit);