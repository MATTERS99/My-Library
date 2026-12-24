const par = document.querySelector("main");
const par1 = document.querySelector(".My_Books");
function Book(author, title, no, status1) {
    this.id = crypto.randomUUID();
    this.author = author;
    this.title = title;
    this.no = no;
    this.status1 = status1;
};
L = [];
assign("J.R.R. Tolkien", "The Hobbit"
    , 295, "Read");
const open = document.querySelector(".add");
const form = document.querySelector("#form");
const dialog = document.querySelector("dialog");
const close = document.querySelector("fieldset button:first-of-type");
form.addEventListener("submit", (event) => {//listening for clicks inside the form rather than the whole html body
    const check = document.querySelector("#status");
    const aut = document.querySelector("#Author").value;
    const titl = document.querySelector("#title").value;
    const noo = document.querySelector("#no").value;
    event.preventDefault();
    if (check.checked) {
        let status1 = "Read";
        assign(aut, titl, noo, status1);
    }
    else {
        let status1 = "Not read";
        assign(aut, titl, noo, status1);
    }
});
open.addEventListener("click", () => dialog.showModal());
close.addEventListener("click", () => dialog.close());
function assign(author, title, no, status1) {
    const book = new Book(author, title, no, status1);
    L.push(book);
    display(L);
}
function display(L) {
    par1.innerHTML = "";
    document.querySelector("#form").reset();
    L.forEach(element => {
        const disp1 = document.createElement("article");
        disp1.dataset.id = element.id;
        const disp2 = document.createElement("div");
        const disp3 = document.createElement("div");
        const disp4 = document.createElement("div");
        const disp5 = document.createElement("div");
        const disp6 = document.createElement("button");
        const disp7 = document.createElement("button");
        disp6.classList.add("remove");
        disp6.textContent = "Remove";
        disp7.classList.add("toggle");
        disp2.textContent = `${element["title"]}`;
        disp3.textContent = `Author: ${element["author"]}`;
        disp4.textContent = `${element["no"]} pages`;
        disp5.textContent = `${element["status1"]}`;
        if (disp5.textContent === "Read") {
            disp7.textContent = "Mark as unread";
        } else {
            disp7.textContent = "Mark as read";
        }
        disp1.appendChild(disp2);
        disp1.appendChild(disp3);
        disp1.appendChild(disp4);
        disp1.appendChild(disp5);
        disp1.appendChild(disp6);
        disp1.insertBefore(disp7, disp6);
        par1.appendChild(disp1);
    });
}
par1.addEventListener("click", (event) => {       //event delegation
    if (event.target.classList.contains("remove")) {
        const id = event.target.parentElement.dataset.id;
        const index = L.findIndex(book => book.id === id);
        L.splice(index, 1);
        display(L);
    }
    if (event.target.classList.contains("toggle")) {
        const id = event.target.parentElement.dataset.id;
        const result = L.find(item => item.id === id);
        result.toggle();
        display(L);
    }
});
Book.prototype.toggle = function () {
    if (this.status1 === "Read") {
        this.status1 = "Not Read";
    } else {
        this.status1 = "Read";
    }
};
