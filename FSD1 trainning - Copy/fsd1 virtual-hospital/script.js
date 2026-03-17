function goTorecommendation(){
    //select all the check boxes
    let selectedcheckboxes=document.querySelectorAll("input[type='checkbox']:checked")
   // console.log(selectedcheckboxes)
   //validate the sympotems
   if(selectedcheckboxes.length==0){
    alert("SELECT alest ONE symptoms")
    return
   }
   //retrive checked or selected symptoms
   let selectsymptoms=[]
   selectedcheckboxes.forEach(function(checkbox){
    selectsymptoms.push(checkbox.value)
   })
   //console.log(selectsymptoms)
   localStorage.setItem("symptoms", selectsymptoms)
   location.href="recommendation.html"
}

function showrecommendation(){
    //retrive the local storage items
    let symptoms=localStorage.getItem("symptoms")
    let severity=""
    let doctor=""
    if(symptoms.includes("cold")|| symptoms.includes("Headache")) {
        severity="SERVER"
        doctor="EMERGENCY DOCTOR"
    }
    else if(symptoms.includes("Cough") || symptoms.includes("StomachPain")){
        severity="MODERATE"
        doctor="SPECALIST DOCTOR"
    }
    else{
        severity="MILD"
        doctor="GENERAL"
    }
    //console.log(severity,doctor)
    localStorage.setItem("doctor",doctor)
    document.getElementById("result").innerHTML=`
    <b>symptoms.</b>${symptoms}<br><br>
    <b>severity:</b>${severity}<br><br>
    <b>recomended doctor:</b>${doctor}
    `}

    function confirmappointment(){
        localStorage.setItem("pname", pname.value);
        localStorage.setItem("age",age.value);
        localStorage.setItem("date",appointmentdate.value);
        location.href="confermation.html"
        return false
    }