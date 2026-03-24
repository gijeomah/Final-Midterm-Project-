//intalizing bttn 
let bttn=document.getElementById("Button1");
bttn.addEventListener('click', calculations);
let div=document.getElementById("display");
function calculations(){
    //gaining user input 
    let loan_amnt=window.prompt("What is your loan");
    //ensuring it is a number
    loan_amnt=Number(loan_amnt);
    let down_pymt=window.prompt("What is your down payment as percentage");
    let loan_trm=window.prompt("How long is your loan");
    loan_trm=Number(loan_trm);
    //Check if 15 or 30
    if (loan_trm!=15 || loan_trm!=30){
        alert("Loan term must be 15 or 30");
    };
    //Setting intial calulations
    let princple_amnt=loan_amnt-down_pymt;
    let fixed_rate=5.75 //idk if I can do that
    //let mnthly_intrate = (fixed_rate/12); //monthly intrest rate 
    let totalMonths = (loan_trm/12);
    let monthly_pymnt=((fixed_rate*princple_amnt)/(1-Math.pow(1+fixed_rate,-totalMonths))).toFixed(2);
    let total_intrest=(monthly_pymnt*totalMonths)-princple_amnt;
    let total_loancost=(princple_amnt+total_intrest);
    //Displaying results
    let p_loan=document.createElement('p');
    p_loan.textContent="Loan Term is:" + loan_trm;
    div.appendChild(p_loan);
    let p_anintrst=document.createElement('p');
    p_anintrst.textContent="Annual intrest rate is: "+fixed_rate;
    div.appendChild(p_anintrst);
    let p_intrspaid=document.getElementById('p');
    


    ///figure out loop right now



    for (let i=0; i<totalMonths;i++){
        let mnthly_intrst=(0.0575/12);
        let remaining_balance=princple_amnt-monthly_pymnt;
        let intrest_paid=remaining_balance*mnthly_intrst;
        let princaple_paid=monthly_pymnt-intrest_paid;
        p_intrspaid.textContent=princaple_paid;
        div.appendChild(p_intrspaid);
        i++;
        
    };

    //remain balance in princaple loan amount - princaple pay 
    //div.appendChild(loan_trm);



    //let mnthly_pymnt=((fixed_rate*princple_amnt)/(1-Math.pow(1+fixed_rate,-totalMonths))).toFixed(2);
    //total_intrest=(mnthly_pymt * to)
    ///Principal = intrest should give payment and payment minus balance should be shown 


};
