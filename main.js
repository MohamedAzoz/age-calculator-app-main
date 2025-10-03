"use strict";

let btn=document.getElementById("btn");
let errorDay=document.getElementById("errorDay");
let errorMonth=document.getElementById("errorMonth");
let errorYear=document.getElementById("errorYear");

btn.addEventListener('click',function(){
    let form=document.getElementById("form");
    let Day= form.getElementsByClassName("Day")[0];
    let Month= form.getElementsByClassName("Month")[0];
    let Year= form.getElementsByClassName("Year")[0];
    let formData=new FormData(form);
    if (!formData.get("Day")) {
        errorDay.innerHTML=
        `<p>This Field is Required</p>`;
        Day.classList.add("error")
    }
    if (!formData.get("Month")) {
        errorMonth.innerHTML=
        `<p>This Field is Required</p>`;
        Month.classList.add("error")
    }
    if (!formData.get("Year")) {
        errorYear.innerHTML=
        `<p>This Field is Required</p>`;
         Year.classList.add("error")
    }
    
    let day = parseInt(formData.get("Day"));
    let month = parseInt(formData.get("Month"));
    let year = parseInt(formData.get("Year"));

    if (day > 31 && [1,3,5,7,8,10,12].includes(month)) {
        errorDay.innerHTML = `<p>Must be a valid day</p>`;
         Day.classList.add("error")
    }
    if (day > 30 && [4,6,9,11].includes(month)) {
        errorDay.innerHTML = `<p>Must be a valid day</p>`;
         Day.classList.add("error")
    }
    if (month === 2) {
        if ((day > 28 && year % 4 !== 0) || (day > 29 && year % 4 === 0)) {
            errorDay.innerHTML = `<p>Must be a valid day</p>`;
             Day.classList.add("error")
        }
    }

    if (month > 12) {
        errorMonth.innerHTML = `<p>Must be a valid month</p>`;
         Month.classList.add("error")
    }

    if (year > 2025) {
        errorYear.innerHTML = `<p>Must be in the post</p>`;
         Year.classList.add("error")
    }
    const date =new Date();
    let yearValue = date.getFullYear() - year;
    let monthValue = (date.getMonth()+1) - month;
    while(monthValue < 0) {
        monthValue += 12;
        yearValue -= 1;
    }
    let dayValue = (date.getDate()) - day;
    while(dayValue < 0) {
        dayValue += 30;
        monthValue -= 1;
    }
    
    if(!isNaN(dayValue) && !isNaN(monthValue) && !isNaN(yearValue)) {
        document.getElementById("numOfYear").innerHTML = yearValue;
        document.getElementById("numOfMonth").innerHTML = monthValue;
        document.getElementById("numOfDay").innerHTML = dayValue;
    }
    
});

/*

if (parseInt(formData.get("Day"))>31&& [1,3,5,7,8,10,12].includes(parseInt(formData.get("Month")))) {
    errorDay.innerHTML=
    `<p>Must be a valid day</p>`;
}
if (parseInt(formData.get("Day"))>30&&[4,6,9,11].includes(parseInt(formData.get("Month")))) {
    errorDay.innerHTML=
    `<p>Must be a valid day</p>`;
}
if (((parseInt(formData.get("Day"))>28&&parseInt(formData.get("Month"))%4!==0)|(parseInt(formData.get("Day"))>29&&parseInt(formData.get("Month"))%4===0))&&parseInt(formData.get("Month"))===2) {
    errorDay.innerHTML=
    `<p>Must be a valid day</p>`;
}
if (parseInt(formData.get("Month"))>12) {
    errorMonth.innerHTML=
    `<p>Must be a valid month</p>`;
}
if (parseInt(formData.get("Year"))>2025) {
    errorYear.innerHTML=
    `<p>Must be a in the post</p>`;
}
// let date=new Date(Date.now());
let yearValue=2025-parseInt(formData.get("Year"));
let monthValue=10-parseInt(formData.get("Month"));
while(monthValue<0) {
    monthValue=12+monthValue;
    yearValue-=1;
}
let dayValue=2-parseInt(formData.get("Day"));
while(dayValue<0) {
    dayValue=30+dayValue;
    monthValue-=1;
}

if(!isNaN(dayValue)&& !isNaN(monthValue)&& !isNaN(yearValue)) {
    document.getElementById("numOfYear").innerHTML=yearValue;
    document.getElementById("numOfMonth").innerHTML=monthValue;
    document.getElementById("numOfDay").innerHTML=dayValue;
}
*/