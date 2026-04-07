const input = document.getElementById('input');
const button = document.getElementById('btn');

button.addEventListener('click', function() {
    
    let value = input.value;

    if (value !== "") {
        if (value % 2 == 0)
    console.log("четное")
        else(console.log("нечетное"))
    }

  }
);
 const list = document.getElementById('list');
  for (let i = 1; i <= 5; i++) {
    let li = document.createElement('li');
    li.textContent = 'элемент:' + i;
    list.appendChild(li);
  }
