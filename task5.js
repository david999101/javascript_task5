// 1
function removeParameter(ob, param) {
    delete ob[param]
    return ob
}


// 2
function leaderboard(arr) {
    const sortedArr = arr.sort((a, b) => b.score - a.score)
    for (let i = 0; i < sortedArr.length; i++) {
        sortedArr[i].rank = i + 1
    }
    return sortedArr
}


// const students = [
//   { name: "Ana", score: 50 },
//   { name: "Nika", score: 80 },
//   { name: "Luka", score: 70 }
// ] 


// console.log(leaderboard(students));


// 3
function longestTitle(arr) {
    const longestTitle = arr.reduce((prev, curr) => {
        if (curr.title.length > prev.title.length) {
            return curr
        }
        return prev
    })
    return longestTitle

}

// const books = [
//     { title: "The Great Gatsby", author: "F. Scott Fitzgerald" },
//     { title: "To Kill a Mockingbird", author: "Harper Lee" },
//     { title: "1984", author: "George Orwell" },
//     { title: "Pride and Prejudice", author: "Jane Austen" },
//     { title: "The Catcher in the Rye", author: "J.D. Salinger" }
// ]

// console.log(longestTitle(books));


// 4
function averageAgePerDepartment(arr) {
    const groupedByDepartment = arr.reduce((prev, curr) => {
        if (!prev[curr.dept]) {
            prev[curr.dept] = []
        }
        prev[curr.dept].push(curr.age)
        return prev
    }, {})

    for (let key in groupedByDepartment) {
        groupedByDepartment[key] = groupedByDepartment[key].reduce((prev, curr) => prev + curr, 0) / groupedByDepartment[key].length
    }

    return groupedByDepartment

}

// const employees = [{ name: "Ana", dept: "HR", age: 25 },
//   { name: "Nika", dept: "IT", age: 30 },
//   { name: "Luka", dept: "IT", age: 22 }]

// console.log(averageAgePerDepartment(employees));


// 5

  
function wordCount(arr) {
    let count = 0
    arr.forEach(e => {
        if(e.comment === ""){

        }
        else{
            count+= e.comment.split(" ").length
        }
    });
    return count
}

// const comments = [
//   { id:1, comment:"Hello world" }, 
//   { id:2, comment:"This is great!" },
//   { id:3, comment:"" }]

// console.log(wordCount(comments));


// 6
function groupByDepartmentDesc(arr) {
    const sortedArr = arr.sort((a, b) => b.salary - a.salary)
    const groupedByDepartment = sortedArr.reduce((prev, curr) => {
        if (!prev[curr.department]) {
            prev[curr.department] = []
        }
        prev[curr.department].push(curr)
        return prev
        }, {})

    return groupedByDepartment
}


// console.log(groupByDepartmentDesc([
//   { name: "Ana", department: "HR", salary: 2000 },
//   { name: "Nika", department: "IT", salary: 5000 },
//   { name: "Luka", department: "IT", salary: 3500 },
//   { name: "Mariam", department: "HR", salary: 3000 }
// ]));


// 7
function fullPrice(arr) {
    let sum = 0
    arr.forEach(e => {
        sum += e.price * e.quantity * ((100 - e.discountPercent)/100)
    });
    
    return sum
}

// console.log(fullPrice([
//   { title: "Laptop", price: 2000, quantity: 1, discountPercent: 10 },
//   { title: "Mouse", price: 50, quantity: 2, discountPercent: 0 },
//   { title: "Keyboard", price: 100, quantity: 1, discountPercent: 20 }
// ]));


8
function arrayToObject(arr) {
    let index = 1
    const newObj = arr.reduce((prev, curr) => {
        prev[index] = curr
        index++
        return prev
    }, {})

    return newObj   
}

// console.log(arrayToObject([
//   { id: 1, name: "Ana", age: 25 },
//   { id: 2, name: "Nika", age: 30 },
//   { id: 3, name: "Luka", age: 22 }
// ]));

