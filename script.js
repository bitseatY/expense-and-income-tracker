const addBtn=document.getElementById("add-btn");
const form=document.getElementById("input-form");
const  balance=document.getElementById("balance");
const tBody=document.getElementById("table-body");
let currentBalance=0.00;

balance.innerHTML="0.00";

addBtn.addEventListener("click",()=>form.classList.add("active"));

form.addEventListener("submit",function(event){
     event.preventDefault();
     const formData=new FormData(form);
     let tRow=document.createElement("tr");
    

     let sign=formData.get("type")==="expense"?"-":"+";
     if(sign==="-"){
        
        currentBalance-=Number(formData.get("amount"));
        tRow.style.backgroundColor="#FBCEB1";
       
     }else{
       
        currentBalance+=Number(formData.get("amount"));
        tRow.style.backgroundColor="#93C572";
      
     }
       balance.innerHTML=`${currentBalance}`;

     tRow.innerHTML=`<td>${sign}</td>  
                    <td>${formData.get("amount")}</td>   
                    <td>${formData.get("reason")}</td>         
                    <td>${new Date().toLocaleDateString()}</td>`;
    
     tBody.appendChild(tRow);
     form.classList.remove("active");
     form.reset();
})

