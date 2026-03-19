

let formsubmit = document.getElementById('formsubmit')
let titleControl = document.getElementById('title')
let bodyControl = document.getElementById('body')
let userIdcontrol = document.getElementById('userId')
let postcontainer = document.getElementById('postcontainer')
let addbtn = document.getElementById('addbtn')
let updatbtn = document.getElementById('updatbtn')
let spinner = document.getElementById('spinner')


function snackbar(msg,icon){
    Swal.fire({
        title:msg,
        icon:icon,
        timer:3000
    })
}



const BASE_URL = "https://jsonplaceholder.typicode.com"

const POST_URL =` ${BASE_URL}/posts`






function createpostcards(arr){
    let result ='';
    for(let i=arr.length-1; i>=0; i--){
        result += `  <div class="col-md-4 mb-4" id="${arr[i].id}">
                <div class="card h-100 mt-5">
                    <div class="card-header"><h3>${arr[i].title}</h3></div>
                    <div class="card-body"><p mb-4>${arr[i].body}</p></div>
                    <div class="card-footer d-flex justify-content-between">
                        <button onclick="onedit(this)" class="btn btn-sm btn-outline-primary">Edit</button>
                        <button onclick="onremove(this)" class="btn btn-sm btn-outline-danger">remove</button>
                    </div>
                </div>
            </div>`

            postcontainer.innerHTML = result;
            
    }
} 
//to get array of obj from backend


function fetchblogs(){

let xhr = new XMLHttpRequest();
spinner.classList.remove('d-none')
//to create an instance or confugration 
xhr.open('GET',POST_URL,true)
xhr.send();


xhr.onload = function (){
    if(xhr.status >= 200 && xhr.status <= 299){
        let postarr = JSON.parse(xhr.response)
       
        createpostcards(postarr);
        spinner.classList.add('d-none');
    }
}

}
fetchblogs()



function onsubmit(eve){
eve.preventDefault();

let POST_OBJ = {
title :titleControl.value,
body : bodyControl.value,
userId : userIdcontrol.value
}
console.log(POST_OBJ)


//to send new post to server side

//api call

let xhr =new XMLHttpRequest();
spinner.classList.remove('d-none')
xhr.open('POST',POST_URL,true)

xhr.send(JSON.stringify(POST_OBJ));

xhr.onload = function (){
    if(xhr.status >= 200 && xhr.status<=299){


        let response = JSON.parse(xhr.response)
        let col = document.createElement('div')
        col.className = "col-md-4 mb-4" 
        col.id = response.id;
        col.innerHTML =  `
                <div class="card h-100 mt-5">
                    <div class="card-header"><h3>${POST_OBJ.title}</h3></div>
                    <div class="card-body"><p mb-4>P${POST_OBJ.body}</p></div>
                    <div class="card-footer d-flex justify-content-between">
                        <button onclick="onedit(this)" class="btn btn-sm btn-outline-primary">Edit</button>
                        <button onclick="onremove(this)" class="btn btn-sm btn-outline-danger">remove</button>
                    </div>
               </div>
             `
            postcontainer.prepend(col);
            spinner.classList.add('d-none')
    snackbar('New post is added successfully','success')
}else{
    snackbar('something went wrong', 'error')
}

}

}


function onedit(ele){
    let EDIT_ID = ele.closest('.col-md-4').id

    localStorage.setItem('EDIT_ID',EDIT_ID)


    let EDIT_URL = `${BASE_URL}/posts/${ EDIT_ID}`
    ///api calll 

    let xhr = new XMLHttpRequest();
    xhr.open("GET",EDIT_URL,true)
    xhr.send(null)///there is no data to send

    xhr.onload = function (){
        if(xhr.status >= 200 && xhr.status <=299){
            let editobj = JSON.parse(xhr.response);
            ///because the response is in stringifyformat
           


            titlecontrol.value = editobj.title;
            bodycontrol.value = editobj.body;
            userIdcontol .value = editobj.userId


             updatebtn.classList.remove('d-none')
            addbtn.classList.add('d-none')
            spinner.classList.add('d-none')
        
        }else{
            spinner.classList.add('d-none')
        }
        }
        
    }




function onremove(ele){
    let getconfirm = confirm('Are you want to remove this item')
    if(getconfirm){
        let REMOVEID = ele.closest('.col-md-4').id;
        let REMOVE_URL = `${BASE_URL}/posts/${ REMOVEID}`
    

//send the requet to delete selected 

spinner.classList.remove('d-none')

let  xhr = new XMLHttpRequest();
xhr.open('DELETE',REMOVE_URL,true)
xhr.send()
xhr.onload = function(){
    if(xhr.status >=200 && xhr.status <=299){
  ele.closest('col-md-4').remove();
  spinner.classList.add('d-none')
  snackbar('post is remoed successfully','error')
}else{
    snackbar('error','error')
}
}

    }
}

formsubmit.addEventListener('submit',onsubmit)


