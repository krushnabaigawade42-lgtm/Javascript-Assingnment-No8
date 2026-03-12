let student = {
    marks: [70, 80, 90, 60],

    average: function(){
        let total = 0;

        for(let i = 0; i < this.marks.length; i++){
            total += this.marks[i];
        }

        return total / this.marks.length;
    }
};

console.log("Average Marks:", student.average());