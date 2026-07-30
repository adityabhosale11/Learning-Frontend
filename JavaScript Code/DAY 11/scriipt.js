class User {
    constructor(name, email) {
        this.name = name;
        this.email = email
    }

    viewData() {
        console.log("The name of user is :", this.name);
        console.log("The Email is :", this.email);
    }
}

class Admin extends User{
    editData(name,email){
        console.log("Edit The Data");

    }
}


let obj = new User("Aditya Bhosale", "aadibhosale001@gmail.com");
console.log("Previous Data");
obj.viewData();

let obj1=new Admin("Pratik Bhosale","pratikbhosale001@gmail.com");
obj1.viewData();
console.log("Updated Data");
