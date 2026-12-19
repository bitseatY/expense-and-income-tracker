const homePage=document.querySelector(".home");
//all variable declaration useful for filter feature start from here
const filterPage=document.querySelector(".filter");
const filter=document.getElementById("filter");
const filterCategoryText=document.getElementById("filter-category-text");
const filterMenu=document.getElementById("filter-menu");
const allExpenseFilter=document.getElementById("all-expense-filter");
const allEarningFilter=document.getElementById("all-earning-filter");
const customFilter=document.getElementById("custom-filter");
const customFilterForm=document.getElementById("custom-filter-form");
const ftbody=document.getElementById("filtered-table-body");
const customFilterType=document.getElementById("custom-filter-type");
const customFilterCategory=document.getElementById("custom-filter-category");
const filterBtn=document.getElementById("filter-btn");
const startDate=flatpickr("#start-date",{
                   dateFormat:"y-m-d",
                   defaultDate:"today",
                   maxDate:"today",
                   disableMobile:true
});
const endDate=flatpickr("#end-date",{
                   dateFormat:"y-m-d",
                   defaultDate:"today",
                   maxDate:"today",
                   disableMobile:true
});

let isAllExpenseFilterEnabled=false;
let isAllEarningFilterEnabled=false;

 
//variables in form input are here
const form=document.getElementById("new-tn-input-form");
const categoryInput=document.getElementById("category-input");
const  typeInput=document.getElementById("type");
let mainTableBody=document.getElementById("table-body");

const addBtn=document.getElementById("add-btn");
const  balanceText=document.getElementById("balance");
const clearHistory=document.getElementById("clear");


let transactions=JSON.parse(localStorage.getItem("transactions"))||[];


let currentBalance=Number(renderTransactionsFromLocalStorage()); //all transactions saved in local storage must be calculated to find current balance.


balanceText.innerHTML=formatNumber(currentBalance);

form.addEventListener("submit",function(event){
     
     event.preventDefault();
     const formData=new FormData(form);
     let tRow=document.createElement("tr");
     let idCounter=transactions.length+1;

     let sign=getSign(formData.get("type"));
     setBackgroundColor(tRow,sign);
     calculateCurrentBalance(sign,Number(formData.get("amount")));
     
     balanceText.innerHTML=formatNumber(currentBalance);
    
     tRow.innerHTML=`<td>${idCounter}</td>
                    <td>${sign}</td> 
                    <td>${formatNumber(Number(formData.get("amount")))}</td>
                    <td>${formData.get("category")}</td>    
                    <td>${formData.get("reason")}</td>         
                    <td>${new Date().toLocaleDateString()}</td>
                    <td><i class="fa-solid fa-xmark xmark"></i></td>`;
     
     
      let transaction={
               id:idCounter,
               kind:tRow.cells[1].textContent,
               amount:Number(formData.get("amount")),
               category:tRow.cells[3].textContent,
               reason:tRow.cells[4].textContent,
               date:tRow.cells[5].textContent,
               xMark:tRow.cells[6].innerHTML,
      }
      
      transactions.push(transaction);
      saveTransactions();
      mainTableBody.appendChild(tRow);
      activateDeleteBtn(tRow);
      form.classList.remove("active");
      form.reset();
})
     
//list of categories in form change when type changes from expense to earning or viceversal
typeInput.addEventListener("change",()=>{
      listCategories(typeInput,categoryInput);
})

addBtn.addEventListener("click",()=>{form.classList.toggle("active")});

clearHistory.addEventListener("click",()=>{
          transactions=[];
          mainTableBody.innerHTML="";
          currentBalance=0.00;
          balanceText.innerHTML=currentBalance;
          saveTransactions();
   })




//all eventlisteners concerning filtering start here 
filter.addEventListener("click",()=>{
       filterMenu.classList.toggle("active");

})

allExpenseFilter.addEventListener("click",()=>{
      if(filterPage.classList.contains("active")&&isAllExpenseFilterEnabled===true){
         filterMenu.classList.remove("active");
         return;
      }
      else if(filterPage.classList.contains("active")&&isAllEarningFilterEnabled===true){
            ftbody.innerHTML="";
      }
       
       homePage.classList.remove("active");
       filterPage.classList.add("active");
       filterCategoryText.textContent="All Expenses";
        let filteredTransaction=transactions.filter(transaction=>transaction.kind==="-");
         if(filteredTransaction.length>0){
         renderTransactions(filteredTransaction,ftbody);
         
        for(const row of ftbody.rows){
            row.cells[6].addEventListener("click",()=>{
                ftbody.removeChild(row);
            })
            
         }
        
 }
         isAllExpenseFilterEnabled=true;
         isAllEarningFilterEnabled=false;
         filterMenu.classList.remove("active");
})
allEarningFilter.addEventListener("click",()=>{
       if(filterPage.classList.contains("active")&&isAllEarningFilterEnabled===true){
         filterMenu.classList.remove("active");
         return;
      }
      else if(filterPage.classList.contains("active")&&isAllExpenseFilterEnabled===true){
            ftbody.innerHTML="";
           
      }
      
       homePage.classList.remove("active");
       filterPage.classList.add("active");
       filterCategoryText.textContent="All Earning";
       let filteredTransaction=transactions.filter(transaction=>transaction.kind==="+");
         if(filteredTransaction.length>0){
         renderTransactions(filteredTransaction,ftbody);
         
        for(const row of ftbody.rows){
            row.cells[6].addEventListener("click",()=>{
                ftbody.removeChild(row);
            })
            
         }
        
      }


         isAllEarningFilterEnabled=true;
         isAllExpenseFilterEnabled=false;
         filterMenu.classList.remove("active");
})
customFilter.addEventListener("click",()=>{
       customFilterForm.classList.add("active");
})
customFilterType.addEventListener("change",()=>{
      listCategories(customFilterType,customFilterCategory);
})
customFilterForm.addEventListener("submit",function(event){
      event.preventDefault();
      let formData=new FormData(customFilterForm);
      let filteredTransaction=[];
      if(formData.get("type")!==""){
          filteredTransaction=filterByTnType(formData.get("type"));  
      }
      /*
      if(formData.get("custom-filter-category")!==""){
         filteredTransaction=filterByTnCategory(formData.get("custom-filter-category"));
      }
      if(formData.get("start-date")!==""){
         filteredTransaction=filterByTnDateRange(formData.get("start-date"),formData.get("end-date"));
      }
      if(formData.get("min-amount")!==""&&formData.get("max-amount")){
         filteredTransaction=filterByTnAmountRange(formData.get("min-amount"),formData.get("max-amount"));
      }*/
      
      
      
     

      


})
function filterByTnType(tnType){
    return transactions.filter(transaction=>transaction.get(kind)===getSign(tnType));
}
function filterByTnCategory(tnCategory){
    return transactions.filter(transaction=>transaction.get(category)===tnCategory);
}
function filterByTnDateRange(startDate,endDate){
    return transactions.filter(transaction=>transaction.get(date)>=startDate&&transaction.get(date)<=endDate);
}
function filterByTnAmountRange(minAmount,maxAmount){
    return transactions.filter(transaction=>transaction.get(amount)>=minAmount&&transaction.get(date)<=maxAmount);
}



//all eventlisteners concerning filtering ends here 

//function that makes clicking the x sign in a row to remove the row from table body and from transactions
function activateDeleteBtn(tRow){
   let rowId=tRow.cells[0].textContent;
   tRow.cells[6].addEventListener("click",function(){
            undoBalance(rowId);
            deleteRowFromMainTable(rowId);
            deleteTransaction(rowId);
            saveTransactions();
           
         });
}
//function that corrects currentbalance after a row removal
function undoBalance(rowId){
      let tRow=findRowById(rowId);
      if(tRow!==null){
         const  tds=tRow.querySelectorAll("td");
          if(tds[1].textContent==="+"){
              currentBalance-=Number((tds[2].textContent).replace(/,/g,""));
          }
         else{
            currentBalance+=Number((tds[2].textContent).replace(/,/g,""));
          }
          balanceText.innerHTML=formatNumber(currentBalance);
      }
      
}

//recreates table from transaction objects stored in local storage and returns currentbalance
function renderTransactions(tnArray,tnBody){
   
   if(tnArray.length>0){

   
        tnArray.forEach(transaction => {
         let tRow=document.createElement("tr");
         tRow.innerHTML=` <td>${transaction.id}</td>
                      <td>${transaction.kind}</td>  
                    <td>${formatNumber(transaction.amount)}</td>  
                   <td>${transaction.category}</td>
                    <td>${transaction.reason}</td>         
                    <td>${transaction.date}</td>
                    <td>${transaction.xMark}</td>`;
        
         activateDeleteBtn(tRow);
         setBackgroundColor(tRow,transaction.kind);          
         tnBody.appendChild(tRow);

      })
      
  
   }
}
function renderTransactionsFromLocalStorage(){
   renderTransactions(transactions,mainTableBody);
   let balance=0;
   if(transactions.length>0){
         transactions.forEach(transaction => {
         
          if(transaction.kind==="+"){
            
             balance+=transaction.amount;
          }
          else{
              balance-=transaction.amount;
          }
         
         
         });
      }
      
   return balance.toFixed(2);


}


//helper functions below here
function saveTransactions(){
     localStorage.setItem("transactions",JSON.stringify(transactions));              

}
//helper function to calculate current balance after adding new transaction to table
function calculateCurrentBalance(sign,amount){
    if(sign==="-"){
        currentBalance-=amount;
        
     }else{
        currentBalance+=amount;
     }
   

}
//function to remove removed row transaction from transactions
function deleteTransaction(rowId){
      
      transactions=transactions.filter(transaction=>transaction.id!==Number(rowId));
}
//function to remove row  from main table
function deleteRowFromMainTable(rowId){
      let row=findRowById(rowId);
      if(row!==null){
         mainTableBody.removeChild(row);
      }
   
}
function findRowById(rowId){
    let row;
   for(const r of mainTableBody.rows){
      if(r.cells[0].textContent===rowId){
          row=r;
          return row;
      }
   }
}
//function to set background color to expenses and earning separately
function setBackgroundColor(tRow,sign){
   if(sign==="-"){
        tRow.classList.add("expense");
       
     }else{
        tRow.classList.add("income");
     }
}
function formatNumber(number){
  return  number.toLocaleString("en-US",{
                                 maximumFractionDigits:2,
                                 minimumFractionDigits:2
                    });
}

function listCategories(tnType,tnCategoryList){
   if(tnType.value==="expense"){
            tnCategoryList.innerHTML=`
                                  <option value="" selected disabled></option>
                                  <option value="food">Food&Drinks</option>
                                  <option value="transport">Transport</option>
                                  <option value="rent">Rent</option>
                                  <option value="utility">Utilites</option>
                                  <option value="clothe">Clothes&Shoe</option>`


      }
        else{
             tnCategoryList.innerHTML=`
                                  <option value="" selected disabled></option>
                                 <option value="salary">Salary</option>
                                  <option value="stock">stock</option>
                                  <option value="gift">Gift</option>`
         
         
}

}

function getSign(tnType){
    return  (tnType==="expense"?"-":"+");
}