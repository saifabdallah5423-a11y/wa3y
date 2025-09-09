let message1 = document.querySelector('.message1'),
    message2 = document.querySelector('.message2')
    title = document.querySelector('.title'),
    count = document.querySelector('.count'),
    day90 = document.querySelector('.day90'),
    btn = document.getElementById('btn');

// message 

message1.onclick = () => {
    alert('  انت تقدر تعملها | you can do it  ')
}

message2.onclick = () => {
    alert(' انا عملت البرنامج دا ليتم حساب كم الايام التي قضاها مريض ليتعافي من اي شيء يدمنه'  )
}

// add days in title



let day = localStorage.getItem('day') ? parseInt(localStorage.getItem('day')) : 0;

// نعرض الرقم اول لما الصفحه تفتح
title.textContent = day;
count.innerHTML = day;


btn.onclick = () => {
    if (day < 100){
        day++;
        title.textContent = day;
        count.innerHTML = day;
        // add current day in localStorage
        localStorage.setItem('day' ,day);
    }
    if (day == 100){
        alert('good🏆✔❤💋, you do  it')
    }
}   
