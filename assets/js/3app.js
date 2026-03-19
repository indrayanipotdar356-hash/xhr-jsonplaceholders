
const submitform = document.getElementById('submitform')
const titlecontrol = document.getElementById('title')
const bodycontrol = document.getElementById('body')
const useridcontrol = document.getElementById('userId')
const addbtn = document.getElementById('addbtn')
const updatebtn = document.getElementById('updatebtn')
const postcontainer = document.getElementById('postcontainer')
const spinner = document.getElementById('spinner')

function snackbar(msg, icon){
    Swal.fire({
        title: msg,
        icon: icon,
        timer: 3000
    })
}

const BASE_URL = 'https://jsonplaceholder.typicode.com'
const POST_URL = `${BASE_URL}/posts`

// create cards
function creatpostcards(arr){
    let result = '';

    for(let i = arr.length-1; i >= 0; i--){
        result += `  
        <div class="col-md-4 mb-4 mt-5" id="${arr[i].id}">
            <div class="card h-100">
                <div class="card-header">
                    <h3>${arr[i].title}</h3>
                </div>
                <div class="card-body">
                    <p>${arr[i].body}</p>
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

// fetch posts
function fetchblogs (){
    let xhr = new XMLHttpRequest()

    xhr.open("GET", POST_URL, true)
    xhr.send()

    xhr.onload = function (){
        if(xhr.status >= 200 && xhr.status <= 299){
            let postarr = JSON.parse(xhr.response)
            creatpostcards(postarr)
        }
    }
}

fetchblogs()

// add post
function onsubmit(eve){
    eve.preventDefault()

    let postobj = {
        title: titlecontrol.value,
        body: bodycontrol.value,
        userId: useridcontrol.value
    }

    let xhr = new XMLHttpRequest()

    xhr.open("POST", POST_URL, true)
   

    xhr.send(JSON.stringify(postobj))

    xhr.onload = function(){
        if(xhr.status >= 200 && xhr.status <= 299){

            let res = JSON.parse(xhr.response)

            let col = document.createElement('div')
            col.className = 'col-md-4 mb-4'
            col.id = res.id

            col.innerHTML = `
            <div class="card h-100">
                <div class="card-header">
                    <h3>${postobj.title}</h3>
                </div>
                <div class="card-body">
                    <p>${postobj.body}</p>
                </div>
                <div class="card-footer d-flex justify-content-between">

                    <button type="button" onclick="onedit(this)" class="btn btn-success">Edit</button>
                    <button type="button" onclick="onremove(this)" class="btn btn-danger">Remove</button>

                </div>
            </div>`

            postcontainer.prepend(col)

            submitform.reset()

            snackbar('New post added successfully','success')
        }
    }
}


// edit
function onedit(ele){
    let EDIT_ID = ele.closest('.col-md-4').id
    localStorage.setItem('EDIT_ID', EDIT_ID)

let EDIT_URL =`${BASE_URL}/posts/${EDIT_ID}`


    
    let xhr = new XMLHttpRequest();
    xhr.open("GET",EDIT_URL,true)

    xhr.send(null)


    xhr.onload = function(){
        if(xhr.status >=200 && xhr.status<=299){
      let postobj = JSON.parse(xhr.response)


      titlecontrol.value = postobj.title;
      bodycontrol.value = postobj.body;
     useridcontrol.value = postobj.userId;


       updatebtn.classList.remove('d-none')
            addbtn.classList.add('d-none')
          

        }
    }
}


// remove
function onremove(ele){

    let getconfirm = confirm('Are you sure you want to remove this post ?')

    if(getconfirm){

        let REMOVE_ID = ele.closest('.col-md-4').id

        let REMOVE_URL = `${BASE_URL}/posts/${REMOVE_ID}`

        let xhr = new XMLHttpRequest()

        xhr.open("DELETE", REMOVE_URL, true)

        xhr.send()

        xhr.onload = function(){

            if(xhr.status >= 200 && xhr.status <= 299){

                ele.closest('.col-md-4').remove()

                snackbar('Post removed successfully','success')
            }
        }
    }
}


// update post
function onupdate(){

    let UPDATE_ID = localStorage.getItem('EDIT_ID')
    localStorage.removeItem('EDIT_ID')

    let UPDATE_OBJ = {
        userId : useridcontrol.value,
        title : titlecontrol.value,
        body : bodycontrol.value,
        id : UPDATE_ID
    }

    let UPDATE_URL = `${BASE_URL}/posts/${UPDATE_ID}`

    let xhr = new XMLHttpRequest()

    xhr.open("PATCH", UPDATE_URL, true)

    xhr.send(JSON.stringify(UPDATE_OBJ))

    xhr.onload = function (){
        if(xhr.status >=200 && xhr.status <=299){

            let card = document.getElementById(UPDATE_ID)

            let title = card.querySelector('.card-header h3')
            let body = card.querySelector('.card-body p')

            title.innerText = UPDATE_OBJ.title
            body.innerText = UPDATE_OBJ.body

            submitform.reset()

            updatebtn.classList.add('d-none')
            addbtn.classList.remove('d-none')

            snackbar('Post updated successfully','success')
        }

    }
}

submitform.addEventListener('submit', onsubmit)
updatebtn.addEventListener('click', onupdate)
