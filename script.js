
const btn = document.getElementById('btn')
const inp = document.getElementById('inp')
const inp2 = document.getElementById('inp2')
const inp3 = document.getElementById('inp3')
const vyv = document.getElementById('vyv')

function fun1() {
    let a = Number(inp.value)
    let b = Number(inp2.value)
    let c = Number(inp3 .value)
    if (!isNaN(a) && !isNaN(b) && !isNaN(c) && a > 0 && b > 0 && c > 0){
        if (a + b > c && a + c > b && b + c > a){
            if (a == b && b == c){
                vyv.textContent = 'Треугольник равносторонний'
            } else if (a == b || b == c || c == a) {
                vyv.textContent = 'Треугольник равнобедренный'
            } else if (a != b && b != c && c != a) {
                vyv.textContent = 'Треугольник разносторонний'
            }
        } else {
            vyv.textContent = "Такого треугольника не существует"
        }

    } else {
        vyv.textContent = 'Ошибка ввода(поле либо пустое, либо вы ввели не число)'
    } 
    
}

btn.addEventListener('click', fun1)

// let b = false

// if (a == b) {
//     console.log('Истина');
    
// } else {
//     console.log('Ложь');
// }

// let a = 0

// switch (key) {
//     case 1:
//         console.log();
        
//         break;
//     case 2:
//         console.log();

//         break;
// }