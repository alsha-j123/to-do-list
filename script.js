function attachCloseBtn(li) {
      var span = document.createElement("SPAN");
      var txt = document.createTextNode("\u00D7");
      span.className = "close";
      span.appendChild(txt);
      li.appendChild(span);

      span.onclick = function() {
        li.classList.add("fadeOut");
        setTimeout(() => li.remove(), 400);
      };
    }

    var listItems = document.querySelectorAll("ul li");
    listItems.forEach(li => attachCloseBtn(li));

    var list = document.querySelector('ul');
    list.addEventListener('click', function(ev) {
      if (ev.target.tagName === 'LI') {
        ev.target.classList.toggle('checked');
      }
    });

    function newElement() {
      var li = document.createElement("li");
      var inputValue = document.getElementById("myInput").value;
      var t = document.createTextNode(inputValue);
      li.appendChild(t);

      if (inputValue === '') {
        alert("You must write something!");
      } else {
        document.getElementById("myUL").appendChild(li);
      }

      document.getElementById("myInput").value = "";
      attachCloseBtn(li);
    }