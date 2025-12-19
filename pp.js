
// Ambil elemen yang dibutuhkan
const inputTask = document.querySelector("input");
const btnTambah = document.querySelector("button");
const todoList = document.querySelector(".todo-list");

// Event tambah tugas
btnTambah.addEventListener("click", function () {
    const taskText = inputTask.value.trim();

    if (taskText === "") {
        alert("Tugas tidak boleh kosong!");
        return;
    }

    // Buat elemen li
    const li = document.createElement("li");

    // Buat span teks tugas
    const span = document.createElement("span");
    span.textContent = taskText;

    // Div action
    const actionDiv = document.createElement("div");
    actionDiv.classList.add("action");

    // Tombol selesai
    const btnDone = document.createElement("button");
    btnDone.textContent = "Selesai";
    btnDone.classList.add("done");

    // Tombol hapus
    const btnDelete = document.createElement("button");
    btnDelete.textContent = "Hapus";
    btnDelete.classList.add("delete");

    // Event tandai selesai
    btnDone.addEventListener("click", function () {
        li.classList.toggle("completed");
    });

    // Event hapus tugas
    btnDelete.addEventListener("click", function () {
        li.remove();
    });

    // Susun elemen
    actionDiv.appendChild(btnDone);
    actionDiv.appendChild(btnDelete);
    li.appendChild(span);
    li.appendChild(actionDiv);
    todoList.appendChild(li);

    // Kosongkan input
    inputTask.value = "";
});

