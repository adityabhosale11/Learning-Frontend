class bankAccount{
    constructor(accountHolder,balance,){
        this.accountHolder=accountHolder;
        this.balance=balance;
    }

    deposit(amount){
        console.log(amount,"Amount Deposited");

    }
    withdraw(amount){
        console.log(amount,"Amount Withdrawed");
    }
    showBalance(){
        console.log("Balance :-",this.balance);
    }
}

let obj=new bankAccount("Aditya",70000);
obj.deposit(7000);
obj.withdraw(5000);
obj.showBalance();