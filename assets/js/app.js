 const postform =  document.getElementById('postform')
 const titlecontrol =  document.getElementById('title')
 const bodycontrol =  document.getElementById('body')
 const useridcontrol =  document.getElementById('userid')
 const spinner = document.getElementById('spinner')
 const addbtn = document.getElementById('addbtn')
 const updatebtn = document.getElementById('updatebtn')
 /// to create >>postbaba 
 //get from DB >>get method
 //remove >> delete
 //update >> put/patch

 
 ///api call ---- asunchronus js,
 
 

function snackbar(msg, icon) {
    Swal.fire({
        title: msg,
        icon: icon,
        timer: 3000
    })
}
  






 
 const BASE_URL  = 'https://jsonplaceholder.typicode.com'

 const POSTS_URL = `${BASE_URL}/posts`;
 const postcontainer = document.getElementById('postcontainer')

 const createpostcards = (arr)=>{
    let result ='';
    
     for(let i=arr.length-1; i>=0; i--){

result += `
<div class="col-md-3 " id="${arr[i].id}">
                
    <div class="card h-100">
        <div class="card-header">
            <h3>${arr[i].title}</h3>
        </div>

        <div class="card-body">
            <p class="mb-4">${arr[i].body}</p>
        </div>

        <div class="card-footer d-flex justify-content-between">
            <button  onclick="onedit(this)" class="btn btn-sm btn-outline-primary">Edit</button>
            <button onclick="onremove(this)" class="btn btn-sm btn-outline-danger">remove</button>
        </div>
    </div>

</div>`
}    
    
    postcontainer.innerHTML=result
 }


 function fetchblogs(){
//1.xmlhttpRequest-- contructor function 
  spinner.classList.remove('d-none')

 let xhr = new XMLHttpRequest()

 //2.OPEN /configration 

xhr.open("GET",POSTS_URL,true)
 //by default the 3rd argument is true-gives asynchronus behavior
//3.send request to server
 xhr.send()

xhr.onload = function(){
    console.log(xhr.status)
     

     if(xhr.status >= 200 && xhr.status < 299){
        let postarr = JSON.parse(xhr.response)
         createpostcards(postarr)
           spinner.classList.add('d-none')
     }
        
    
}


//if api call is success the response will 200to 299 
 }
 

 fetchblogs()


 function onsubmit(eve){
    eve.preventDefault()

    //get post-obj from form controls


    let obj = {
        title:titlecontrol.value,
        body:bodycontrol.value,
        userid :useridcontrol.value
    }

    console.log(obj)
    //apicall to send post obj at serverside
  spinner.classList.remove('d-none')
    let xhr = new XMLHttpRequest()

console.log(xhr)

xhr.open('POST',POSTS_URL,true)
xhr.send(JSON.stringify(obj))

xhr.onload = function(){
if(xhr.status >=200 && xhr.status <=299){
    
     //if api call is successfull 
    let res = JSON.parse(xhr.response )
 //then create the new post-card for the new blogs in ui
    let col = document.createElement('div');
    col.className = 'col-md-3 mb-4'
     col.id = res.id;
     col.innerHTML = ` <div class="card h-100"> 
                    <div class="card-header">
                  <h3>${obj.title}</h3>
                    </div>
                    <div class="card-body">
                        <p class="mb-4">${obj.body}</p>
                    </div>
                    <div class="card-footer d-flex justify-content-between">
                        <button onclick="onedit(this)" class="btn btn-sm btn-outline-primary">Edit</button>
                        <button onclick="onremove(this)" class="btn btn-sm btn-outline-danger">remove</button>
                    </div>
                </div>`

                postcontainer.prepend (col);
                spinner.classList.add('d-none');

}else{
    snackbar('somthing went wrong','error')
    
}


}
}


function onedit(ele){
   let EDIT_ID= ele.closest('.col-md-3').id
   localStorage.setItem('EDIT_ID',EDIT_ID);
   spinner.classList.remove('d-none');

   let xhr = new XMLHttpRequest();
  xhr.open('GET', `${POSTS_URL}/${EDIT_ID}`, true)
   xhr.send(null)

xhr.onload = function(){
     if (xhr.status >= 200 && xhr.status < 300) {
            let Obj2 = JSON.parse(xhr.response)


           titlecontrol.value = Obj2.title;
           bodycontrol.value = Obj2.body;
           useridcontrol.value = Obj2.userId;

            updatebtn.classList.remove('d-none')
            addbtn.classList.add('d-none')


            spinner.classList.add('d-none')
            snackbar('post is updated successfully!!','success')
           
}else{
      snackbar('post is not updated ','error')
}


}
} 


function onremove(ele){

let getconfirm = confirm("Are you sure")

if(getconfirm){

let REMOVE_ID = ele.closest('.col-md-3').id

let REMOVE_URL = `${BASE_URL}/posts/${REMOVE_ID}`

spinner.classList.remove('d-none')

let xhr = new XMLHttpRequest()

xhr.open("DELETE", REMOVE_URL, true)

xhr.send()

xhr.onload = function(){

if(xhr.status >=200 && xhr.status <=299){

ele.closest('.col-md-3').remove()

spinner.classList.add('d-none')

}

}

}

}





function onupdate(){

    let UPDATE_ID = localStorage.getItem('EDIT_ID');
    localStorage.removeItem('EDIT_ID')

    let UPDATED_OBJ = {
        title : titlecontrol.value,
        body :bodycontrol.value,
        userId :useridcontrol.value,
        id :UPDATE_ID }

        let UPDATE_URL = `${BASE_URL}/posts/${UPDATE_ID}`
        spinner.classList.remove('d-none')

        let xhr = new XMLHttpRequest();

        xhr.open("PATCH",UPDATE_URL,true)

        xhr.send(JSON.stringify(UPDATED_OBJ))

        xhr.onload = function(){
             if (xhr.status >= 200 && xhr.status <= 299){
                let res = JSON.parse(xhr.response)
                postform.reset();


                let col = document.getElementById(UPDATE_ID)
                let h3 = col.querySelector('.card-header h3')
                 let p = col.querySelector('.card-body p')

                 h3.innerText = UPDATED_OBJ.title,
                 p.innerText = UPDATED_OBJ.body,

                 updatebtn.classList.add('d-none')
                 addbtn.classList.remove('d-none')

                 spinner.classList.add('d-none')
             }else{
                console.log(error)
             }
        }

}
 
 postform.addEventListener('submit',onsubmit);
 updatebtn.addEventListener('click',onupdate)

