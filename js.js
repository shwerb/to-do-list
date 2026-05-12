let text = document.getElementById("text");
let add = document.getElementById("add");
let ul = document.getElementById("ul");
let edithtml = document.getElementById("edit");
let edittext = document.getElementById("edittext");
let editbut = document.getElementById("editbut");
onload = text.focus();
let list = JSON.parse(window.localStorage.getItem("list"))
  ? JSON.parse(window.localStorage.getItem("list"))
  : [];

function creating() {
  let li = "";
  for (let i in list) {
    li += `<li><button onclick="edit(${i})"><span class="material-symbols-outlined">
    edit_note
    </span></button><p id=${i} ${
      list[i].checked
        ? `style=color:rgba(128,0,0,.5);text-decoration:line-through`
        : `style=color:black;text-decoration:none`
    }>${list[i].tex}</p><div class="bt"><input type="checkbox" title="done" ${
      list[i].checked ? "checked" : ""
    } onclick="done(${i})"/><button onclick="deleting(${i})"><span class="material-symbols-outlined">
    delete
    </span></button></div></li>
    `;
  }
  ul.innerHTML = li;
  window.localStorage.setItem("list", JSON.stringify(list));
}

if (list) {
  creating();
}

function adding() {
  if (text.value != "")
    list.push({
      tex: text.value,
      checked: false,
    });
  creating();
  text.value = "";
  text.focus();
}

function deleting(i) {
  let con = confirm("are you sure you want to delet");
  if (con) {
    list.splice(i, 1);
    creating();
  }
}

function done(i) {
  list[i].checked = !list[i].checked;
  creating();
}

add.onclick = adding;
text.addEventListener("keyup", (e) => {
  if (e.code == "Enter" || e.code == "NumpadEnter") {
    adding();
  }
});

function editing(e) {
  list[e].tex = edittext.value ? edittext.value : list[e].tex;
  console.log(e);
  creating();
  edittext.value = "";
  edithtml.className = "edit hide";
}

function edit(i) {
  edithtml.className = "edit ";
  edittext.focus();
  let e = i;
  edithtml.onclick = () => editing(e);
}
