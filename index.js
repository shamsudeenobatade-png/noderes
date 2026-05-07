// const name = 'Obatade Shamsudeen';
// console.log(name);

// const x = 5;
// const y = 19;
// const sum = x + y;
// console.log(`The sum of ${x} and ${y} is ${sum}.`);
const express = require('express');
const app = express();
const port = 4000;
const student = [
    {
        id: 1,
        name: 'Shamsudeen',
        age: 20,
        course: 'Software Engineering'
    },
    {
        id: 2,
        name: 'Adebambo',
        age: 20,
        course: 'Software Engineering'
    },
    {
        id: 3,
        name: 'Obatade',
        age: 25,
        course: 'Cyber Security'
    },
    {
        id: 4,
        name: 'Warix',
        age: 20,
        course: 'Clouding computing'
    },
    {
        id: 5,
        name: 'Sham',
        age: 16,
        course: 'Software Engineering'
    },
    {
        id: 6,
        name: 'deen',
        age: 20,
        course: 'Hardware Engineering'
    },
    {
        id: 7,
        name: 'Ade',
        age: 20,
        course: 'Artificial Intelligence'
    },
    {
        id: 8,
        name: 'Abiodun',
        age: 25,
        course: 'Software Engineering'
    },

]
app.get('/home', (req, res) => {
    res.send('Welcome to my Express server!');
})

app.get('/about',(req, res)=> {
    res.sendFile(__dirname + '/index.html');
    console.log(__dirname)
})
app.get('/students',(req, res) =>{
    res.json(student);
});

app.listen(port, () => {
    console.log(`Server is running on port ${port}`)
})
{

}