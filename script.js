const addBtn=document.getElementById("add-btn");
const form=document.getElementById("input-form");
const  balanceText=document.getElementById("balance");
const tBody=document.getElementById("table-body");
let transactions=JSON.parse(localStorage.getItem("transactions"))||[];
let currentBalance=renderTransactions();

balanceText.innerHTML=`${currentBalance.toFixed(2)}`;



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
      balanceText.innerHTML=`${currentBalance.toFixed(2)}`;

     tRow.innerHTML=`<td>${sign}</td>  
                    <td>${Number(formData.get("amount")).toFixed(2)}</td>   
                    <td>${formData.get("reason")}</td>         
                    <td>${new Date().toLocaleDateString()}</td>
                    <td><i class="fa-solid fa-xmark xmark"></i></td>`;
      
      let transaction={
               sign:tRow.cells[0].textContent,
               amount:tRow.cells[1].textContent,
               reason:tRow.cells[2].textContent,
               date:tRow.cells[3].textContent,
               undoSign:tRow.cells[4].textContent
      }
      transactions.push(transaction);
      saveTransactions();
     
   




    
     tBody.appendChild(tRow);
     tRow.cells[4].addEventListener("click",function(){
            enableUndo(tRow);
           tBody.removeChild(tRow); 
           
         });
     form.classList.remove("active");
     form.reset();
})


function enableUndo(tRow){
      const  tds=tRow.querySelectorAll("td");
      
      if(tds[0].textContent==="+"){
        
         currentBalance-=Number(tds[1].textContent);

      }
      else{
         currentBalance+=Number(tds[1].textContent);
      }
      balanceText.innerHTML=`${currentBalance.toFixed(2)}`;
      


}
function saveTransactions(){
     localStorage.setItem("transactions",JSON.stringify(transactions));              

}

function renderTransactions(){
   let balance=0.00;
   if(transactions.length>0){

   
        transactions.forEach(transaction => {
         let tRow=document.createElement("tr");
         tRow.innerHTML=`<td>${transaction.sign}</td>  
                    <td>${Number(transaction.amount).toFixed(2)}</td>   
                    <td>${transaction.reason}</td>         
                    <td>${transaction.date}</td>
                    <td>${transaction.undoSign}</td>`;
          tBody.appendChild(tRow);
          if(transaction.sign==="+"){
             balance+=Number(transaction.amount).toFixed(2);
          }
          else{
              balance-=Number(transaction.amount).toFixed(2);
          }
         });
      }
   return balance;

}