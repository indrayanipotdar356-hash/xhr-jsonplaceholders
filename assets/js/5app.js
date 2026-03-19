
const submitform = document.getElementById('submitform');
const titlecontrol = document.getElementById('title'); 
const urlcontrol = document.getElementById('url');
const thumbnailUrl = document.getElementById('thumbnailUrl');
const albumid = document.getElementById('albumid');
const addbtn = document.getElementById('addbtn');
const updatebtn = document.getElementById('updatebtn');
const postcontainer = document.getElementById('postcontainer')

const BASE_URL = 'https://jsonplaceholder.typicode.com'

const POST_URL = `${BASE_URL}/photos`



function createphotos(arr){
  
    let result ='';
    for(let i=arr.length-1; i>=0; i--){
        result += `<div class="col-md-6 mt-5" id="${arr[i].id}">
              <div class="card">
                <div class="card-header">
        <span>${arr[i].title}</span>

                </div>
                <div class="card-body">
                  <img src="https://picsum.photos/200?random=${arr[i].id}" class="img-fluid mb-3">
                  <img src="https://picsum.photos/100?random=${arr[i].id}">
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



function fetchphotos (){
    let xhr = new XMLHttpRequest();

xhr.open("GET",POST_URL,true)

xhr.send()

xhr.onload = function (){
    if(xhr.status >=200 && xhr.status <= 299){
      let data = JSON.parse(xhr.response)
      createphotos(data.slice(0,20))
    }
}

}
fetchphotos();


function onsubmit(eve){
  eve.prventDefault();

  let obj ={
    title : titlecontrol.value,
    Url :urlcontrol.value,
    thumbnailUrl : thumbnailUrl.value,
    albumid : albumid.value
  }

  let xhr = new XMLHttpRequest();

  xhr.open("GET",POST_URL,true)

  xhr.send();

  xhr.onload = function (){
    if(xhr.status >= 200 && xhr.staus <= 299){
             (xhr.response)

    }
  } 
}




submitform.addEventListener('submit',onsubmit)
