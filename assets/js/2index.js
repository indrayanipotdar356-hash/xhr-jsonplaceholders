const  postform = document.getElementById('postform');
const  titlecontrol = document.getElementById('title');
const bodycontrol = document.getElementById('body');
const useridcontrol = document.getElementById('userid');
const addbtn = document.getElementById('addbtn');
const updatebtn = document.getElementById('updatebtn');
const postcontainer = document.getElementById('postcontainer')



function snackbar(msg,icon){
Swal.fire({
    title:msg,
    icon:icon,
    timer: 3000
})
}

const BASE_URL = `https://jsonplaceholder.typicode.com`

const POST_URL = `${BASE_URL}/posts`



function createposts(arr){

    
    let result ='';
    for(let i=arr.length-1; i>=0; i--){
        result += `<div class="col-md-6 mt-5" id="${arr[i].id}">
                <div class="card">
                    <div class="card-header"><h3>${arr[i].title}</h3></div>
                    <div class="card-body"><p class="mb-4">${arr[i].body}</p></div>
                    <div class="card-footer d-flex justify-content-between">

                        <button type="button" onclick="onedit(this)" class="btn btn-success">Edit</button>
                        <button type="button" onclick="onremove(this)" class="btn btn-danger">Remove</button>
                    </div>
                </div>
            </div>`

           
    }
    
            postcontainer.innerHTML=result;

}


function fetchblogs (){
    
let xhr = new XMLHttpRequest();

xhr.open("GET",POST_URL,true)

xhr.send();
xhr.onload = function(){
    if(xhr.status >=200 && xhr.status <= 299){
        let postarr = JSON.parse(xhr.response)
        console.log(postarr)
        createposts(postarr)
    }
}


}

fetchblogs();

function onsubmit(eve){
eve.preventDefault();

let postobj = {
    title : titlecontrol.value,
    body:  bodycontrol.value,
    userId : useridcontrol.value
}
  


let xhr = new XMLHttpRequest();
xhr.open("POST",POST_URL,true)

xhr.send(JSON.stringify(postobj))

xhr.onload = function(){
    if(xhr.status >= 200 && xhr.status <=299){
        let res = JSON.parse(xhr.response)
       
        let col = document.createElement('div')
        col.className = "col-md-6 mt-5"
        col.id = res.id;

        col.innerHTML = `  <div class="card h-100">
                    <div class="card-header"><h3>${postobj.title}</h3></div>
                    <div class="card-body"><p class="mb-4">${postobj.body}</p></div>
                    <div class="card-footer d-flex justify-content-between"">

                        <button type="button" onclick="onedit(this)" class="btn btn-success">Edit</button>
                        <button type="button" onclick="onremove(this)" class="btn btn-danger">Remove</button>
                    </div>
                </div>`


                postcontainer.prepend(col)
                postform.reset();
                
                snackbar('new post is added successfully!!!','success')

    }
    postcontainer.prepend(col)
}

}


function onedit(ele){

    let EDIT_ID = ele.closest('.col-md-6').id

    localStorage.setItem('EDIT_ID',EDIT_ID)

    let EDIT_URL = `${BASE_URL}/posts/${EDIT_ID}`

    let xhr = new XMLHttpRequest();
    xhr.open("GET",EDIT_URL,true)
    xhr.send(null);

    xhr.onload =function (){
        if(xhr.status >=200 && xhr.status <= 299){

            let res = JSON.parse(xhr.response)
         
            titlecontrol.value = res.title
            bodycontrol.value = res.body
            useridcontrol.value = res.userId


            updatebtn.classList.remove('d-none')
            addbtn.classList.add('d-none')
           

        }
    }


}

function onupdate(ele){
let UPDATE_ID = localStorage.getItem('EDIT_ID')

localStorage.removeItem('EDIT_ID')

let UPDATE_URL = `${BASE_URL}/posts/${UPDATE_ID}`

let UPDATED_OBJ = {
    title :titlecontrol.value,
    body:bodycontrol.value,
    userId : useridcontrol.value,
    id : UPDATE_ID
}
let xhr = new XMLHttpRequest();

xhr.open('PATCH',UPDATE_URL,true)
xhr.send(JSON.stringify(UPDATED_OBJ))

xhr.onload = function(){

    if(xhr.status>= 200 && xhr.status <=299){
        let card = document.getElementById(UPDATE_ID)
        
            let title = card.querySelector('.card-header h3')
            let body = card.querySelector('.card-body p')

            title.innerText = UPDATED_OBJ.title
            body.innerText = UPDATED_OBJ.body

            postform.reset()


            updatebtn.classList.add('d-none')
            addbtn.classList.remove('d-none')
            snackbar('post is updated successfully!!!','success')
    }else{
        console.log('update failed!!')
    }
}

}


function onremove(ele){
let REMOVE_ID = ele.closest('.col-md-6').id
let REMOVE_URL = `${BASE_URL}/posts/${REMOVE_ID }`

let getconfirm = confirm('Are you sure u want to remove this post')
if(getconfirm){
    let xhr = new XMLHttpRequest();

    xhr.open("DELETE",REMOVE_URL,true)
    xhr.send()
    xhr.onload = function(){
        if(xhr.status >=200 && xhr.status <=299){
            ele.closest('.col-md-6').remove();

            snackbar('post is removed','success')
        }
    }
}
}

postform.addEventListener('submit',onsubmit)
updatebtn.addEventListener('click',onupdate)