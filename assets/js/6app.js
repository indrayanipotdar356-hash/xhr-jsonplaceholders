

const formsubmit = document.getElementById('formsubmit');
const username = document.getElementById('username');
const email = document.getElementById('email');
const password = document.getElementById('password')
const addbtn = document.getElementById('addbtn')
const updatebtn = document.getElementById('updatebtn');
const postcontainer = document.getElementById('postcontainer');



function snackbar (msg,icon){
    Swal.fire({
        title:msg,
        icon :icon,
        timer :3000
    })
}
console.log(email.value);
console.log(username.value);

const BASE_URL =  'https://jsonplaceholder.typicode.com'

 const POST_URL = `${BASE_URL}/users`


function createcards(arr){
   let  result ='';
    for(let i= arr.length-1; i>=0; i--){
        result += ` <div class="col-md-5 mt-5" id="${arr[i].id}">
                <div class="card">
                   <div class="card-body">
                    <h3>${arr[i].username}</h3>
                    <p>${arr[i].email}</p>
                  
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
xhr.onload = function(){

    if(xhr.status >=200 && xhr.status <= 299 || xhr.status === 304){

        let postarr = JSON.parse(xhr.response)
        createcards(postarr)
    }
}
}
fetchdata()

function onsubmit(eve){
    console.log('clicked!!')

    eve.preventDefault();

    let uname = username.value;

    console.log(uname)
    let mail = email.value;

    console.log(mail)
    let postobj = {
        username : uname,
        email: mail
        
    }


    let xhr = new XMLHttpRequest();
    xhr.open("POST",POST_URL,true)
    xhr.send(JSON.stringify(postobj))

    xhr.onload = function (){
        if(xhr.status >= 200 && xhr.status <= 299){
                console.log(xhr.response);
            let res = JSON.parse(xhr.response)


            let col = document.createElement('div')
            col.className = "col-md-5 mt-5"
            col.id = res.id
            col.innerHTML = `
                <div class="card">
                   <div class="card-body">
                    <h3>${uname}</h3>
                    <p>${mail}</p>
                  
                   </div>
                   <div class="card-footer d-flex justify-content-between">

                     <button type="button" onclick="onedit(this)" class="btn btn-success">Edit</button>
                    <button type="button" onclick="onremove(this)" class="btn btn-danger">Remove</button>
                   </div>
                </div>
            </div>`

            postcontainer.prepend(col)

            formsubmit.reset()
            snackbar('new user posted successfully!!','success')
        }
        

            
    }
}


function onedit(ele){

    let EDIT_ID = ele.closest('.col-md-5').id

    localStorage.setItem('EDIT_ID',EDIT_ID);

    EDIT_URL = `${BASE_URL}/users/${EDIT_ID}`

    let xhr = new XMLHttpRequest();

    xhr.open("GET",EDIT_URL,true);

    xhr.send(null);

    xhr.onload = function(){

        if(xhr.status>=200 && xhr.status <=299){
            console.log(xhr.response)

           let editedobj = JSON.parse(xhr.response)

            username.value =  editedobj.username
             email.value = editedobj.email
            
      updatebtn.classList.remove('d-none')
      addbtn.classList.add('d-none');
       snackbar('user is updated successfullyy!!','success')    
        }
    }
}


function onremove(ele){


    let REMOVE_ID  = ele.closest('.col-md-5').id

    let REMOVE_URL = `${BASE_URL}/users/${REMOVE_ID}`

    let getconfirm = confirm('Are u sure to remove this item ')

    if(getconfirm){

        let xhr = new XMLHttpRequest();

        xhr.open("DELETE",REMOVE_URL,true)
        xhr.send();

        xhr.onload = function (){
            if(xhr.status >= 200 && xhr.status <= 299){
                ele.closest('.col-md-5').remove()

                snackbar('selected user deleted successfully!!','success')
            }


        }

    }
}


function onupdate(eve){
eve.preventDefault();
 let UPDATE_ID = localStorage.getItem('EDIT_ID');
 localStorage.removeItem('EDIT_ID')

 let UPDATE_URL = `${BASE_URL}/users/${UPDATE_ID}`

let UPDATED_OBJ = {
    username : username.value,
    email : email.value,
    id : UPDATE_ID
}


let xhr = new XMLHttpRequest();

xhr.open("PATCH",UPDATE_URL,true);

xhr.send(JSON.stringify(UPDATED_OBJ));

xhr.onload = function (){
    if(xhr.status >=200 && xhr.status <=299){
        console.log(xhr.response)


        let card = document.getElementById('UPDATE_ID')
        let username = document.querySelector('.card-body h3')
        let email = document.querySelector('.card-body p')
      

        username.innerHTML = UPDATED_OBJ.username
        email = UPDATED_OBJ.email

            updatebtn.classList.add('d-none')
            addbtn.classList.remove('d-none')

             formsubmit.reset()

          snackbar('selected user updated successfully!!','success') 
    }
}

}
        








updatebtn.addEventListener('click',onupdate)
formsubmit.addEventListener('submit',onsubmit);