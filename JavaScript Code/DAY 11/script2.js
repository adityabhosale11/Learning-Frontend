class Student{
    constructor(name,age,course){
        this.name=name;
        this.age=age;
        this.course=course;
    }

    introduce(){
        console.log("Hii Myself :",this.name);
        console.log("My Age Is :",this.age);
        console.log("Course Is :",this.course);

    }
}

let obj=new Student("Aditya",21,"CSE");
obj.introduce();