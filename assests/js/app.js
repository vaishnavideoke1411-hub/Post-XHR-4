const cl = console.log;

const inputForm = document.getElementById('inputForm')
const title = document.getElementById('title')
const body = document.getElementById('body')
const userId = document.getElementById('userId')
const AddButton = document.getElementById('AddButton')
const UpdateButton = document.getElementById('UpdateButton')
const cardContainer = document.getElementById('cardContainer')
const spinner = document.getElementById('spinner')


let postsArr = []

let BASE_URL = 'https://jsonplaceholder.typicode.com'

function snackbar(msg,icon){
    swal.fire({
        title : msg ,
        icon : icon ,
        timer : 3000
    })

}

function createPOsts(){
    spinner.classList.remove('d-none')

    let xhr = new XMLHttpRequest()

    let Post_url = `${BASE_URL}/posts`

    xhr.open('GET',Post_url)
    xhr.send(null)

    xhr.onload = function(){
        postsArr = JSON.parse(xhr.response)

        createCards(postsArr.reverse())
    }

    spinner.classList.add('d-none')
}

createPOsts()

function createCards(arr){
    let result = ''

    arr.forEach(ele => {
        result += `
        <tr id = ${ele.id}> 
            <td>${ele.userId}</td>
            <td>${ele.title}</td>
            <td>${ele.body}</td>
            <td><i type = 'button' class="fa-regular fa-pen-to-square fa-2x text-dark" onclick='onEdit(this)'</td>
            <td><i type = 'button' class="fa-solid fa-trash fa-2x text-success " onclick='onRemove(this)'</td>
        </tr>
        `
    });
    cardContainer.innerHTML = result

    spinner.classList.add('d-none')
}

function onSubmit(ele){
    spinner.classList.remove('d-none')

    ele.preventDefault()

    let Post_url = `${BASE_URL}/posts`

    let newObj = {
        userId : userId.value,
        title : title.value,
        body : body.value
    }
    postsArr.unshift(newObj)


    let xhr = new XMLHttpRequest()

    xhr.open('GET' , Post_url)
    xhr.send(JSON.stringify(newObj))

    xhr.onload = function(){
        if(xhr.status >= 200 && xhr.status <= 299){
            let response = JSON.parse(xhr.response)

            let tr = document.createElement('tr')
            tr.className = 'table'

            tr.id = newObj.id

            tr.innerHTML = `
        
                <td>${newObj.userId}</td>
                <td>${newObj.title}</td>
                <td>${newObj.body}</td>
                <td><i type = 'button' class="fa-regular fa-pen-to-square fa-2x text-dark" onclick='onEdit(this)'</td>
                <td><i type = 'button' class="fa-solid fa-trash fa-2x text-success " onclick='onRemove(this)'</td>
            </tr>
            `

            cardContainer.prepend(tr)
            inputForm.reset()

            snackbar(`The New Card ${response.id} is Added Successfully...!` , 'success')

            spinner.classList.add('d-none')

        }else{
            snackbar(err , 'error')
        }
    }
}


function onEdit(ele){
    spinner.classList.remove('d-none')

    let EditId = ele.closest('tr').id;

    localStorage.setItem('EditId' , EditId)
    let EditId_Url = `${BASE_URL}/posts/${EditId}`

    let xhr = new XMLHttpRequest()

    xhr.open('GET',EditId_Url)
    xhr.send(null);

    xhr.onload = function(){
        let EditObj = JSON.parse(xhr.response)

        inputForm.classList.remove("d-none");

        userId.value = EditObj.userId
        title.value = EditObj.title
        body.value = EditObj.body

      
        AddButton.classList.add('d-none')
        UpdateButton.classList.remove('d-none')

        // inputForm.scrollIntoView({
        //     behavior: "smooth",
        //     block: "start",
        // });

        window.scrollTo({
            top : 0,
            behavior : "smooth"
        });

    }
    spinner.classList.add('d-none')
}

function onUpdate(){
    spinner.classList.remove('d-none')

    let UpdateId = localStorage.getItem('EditId')


    let UpdateObj = {
        userId : userId.value ,
        title : title.value ,
        body : body.value ,
        id : UpdateId
    }
    

    let PUT_Url = `${BASE_URL}/posts/${UpdateId}`

    let xhr = new XMLHttpRequest()

    xhr.open('PUT' , PUT_Url)
    xhr.send(JSON.stringify(UpdateObj))

    xhr.onload = function(){
        let tr = document.getElementById(UpdateId).children

        tr[0].innerHTML = UpdateObj.userId
        tr[1].innerHTML = UpdateObj.title
        tr[2].innerHTML = UpdateObj.body
        inputForm.reset()


        

        AddButton.classList.remove('d-none')
        UpdateButton.classList.add('d-none')

        


        snackbar(`The Posts Item ID ${UpdateId} Is Updated Successfully...!` , 'success')

        spinner.classList.add('d-none')
    }
    
}

function onRemove(ele){
    spinner.classList.remove('d-none')

    let RemoveId = ele.closest('tr').id


    Swal.fire({
        title: "Are you sure?",
        text: "You won't be able to revert this!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Yes, delete it!"

        }).then((result) => {
            if (result.isConfirmed){
                let Remove_Url = `${BASE_URL}/posts/${RemoveId}`
                let xhr = new XMLHttpRequest()

                xhr.open('DELETE',Remove_Url)
                xhr.send(null)

                xhr.onload = function(){
                    ele.closest('tr').remove()

                    snackbar(`The Posts Item Id ${RemoveId} Is Updated Successfully...!` , 'success')

                }
            }
        })
        spinner.classList.add('d-none')
    }

inputForm.addEventListener('submit',onSubmit)
UpdateButton.addEventListener('click',onUpdate)


