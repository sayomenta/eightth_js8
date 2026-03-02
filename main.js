document.addEventListener("DOMContentLoaded", function () {
  const elementDiv = document.querySelector(".element");
  const myElement = document.getElementById("myParagraph");
  const button1 = document.getElementById("button1");
  const button2 = document.getElementById("button2");
  const button3 = document.getElementById("button3");
  const button4 = document.getElementById("button4");
  const button5 = document.getElementById("button5");

  // 1.Создать кнопку button 1, которая будет запускать функцию, при которой элементу div с классом element будет задаваться ширина и высота (размеры произвольные)
  button1.addEventListener("click", function () {
    elementDiv.style.width = "300px";
    elementDiv.style.height = "200px";
    elementDiv.style.backgroundColor = "lightblue"; // добавим цвет, чтобы было видно
    elementDiv.style.border = "2px solid black";
    elementDiv.style.padding = "20px";

    // Меняем еще и текст, чтобы точно видеть, что кнопка работает
    elementDiv.innerHTML = "Ширина: 300px, Высота: 200px";
  });

  // 2.Добавить 3 дополнительных класса и написать функцию при нажатии на кнопку эти 3 класса будут присваиваться к 1 элементу (элемент произвольный)
  button2.addEventListener("click", function () {
    myElement.classList.add("class1");
    myElement.classList.add("class2");
    myElement.classList.add("class3");

    // Стили для class1
    if (myElement.classList.contains("class1")) {
      myElement.style.border = "2px solid black";
      myElement.style.backgroundColor = "LightCyan";
    }

    // Стили для class2
    if (myElement.classList.contains("class2")) {
      myElement.style.fontSize = "24px";
      myElement.style.color = "DarkBlue";
      myElement.style.fontWeight = "bold";
    }

    // Стили для class3
    if (myElement.classList.contains("class3")) {
      myElement.style.textDecoration = "underline";
      myElement.style.boxShadow = "5px 5px 10px gray";
    }

    // Добавим текст, чтобы показать, какие классы добавлены
    myElement.innerHTML =
      "У этого элемента есть классы: " + myElement.classList;

    console.log("Добавлены классы:", myElement.classList);
  });

  // 3.Написать функцию, которая при клике по кнопке будет удалять любой из 3 классов, что были присвоены во 2 задаче
  button3.addEventListener("click", function () {
    myElement.classList.remove("class1");

    // Убираем стили class1
    myElement.style.border = "none";
    myElement.style.backgroundColor = "";

    myElement.innerHTML = "Остались классы: " + myElement.classList;
    console.log("Удален class1, остались:", myElement.classList);
  });

  button4.addEventListener("click", function () {
    myElement.classList.remove("class2");

    // Убираем стили class2
    myElement.style.fontSize = "";
    myElement.style.color = "";
    myElement.style.fontWeight = "";

    myElement.innerHTML = "Остались классы: " + myElement.classList;
    console.log("Удален class2, остались:", myElement.classList);
  });

  button5.addEventListener("click", function () {
    myElement.classList.remove("class3");

    // Убираем стили class3
    myElement.style.textDecoration = "";
    myElement.style.boxShadow = "";

    myElement.innerHTML = "Остались классы: " + myElement.classList;
    console.log("Удален class3, остались:", myElement.classList);
  });
});
