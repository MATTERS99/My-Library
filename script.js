
const par = document.querySelector("main");
const par1=document.querySelector(".My_Books")
function Book(author, title, no, status) {
    this.author = author;
    this.title = title;
    this.no = no;
    this.status = status;
};
L = [];

assign("J.R.R. Tolkien", "The Hobbit"
    , 295, "Read");


function assign(author, title, no, status) {
    const book = new Book(author, title, no, status);
    L.push(book)
    display(L)
}


function display(L) {



    L.forEach(element => {
        const disp1 = document.createElement("article");
        const disp2 = document.createElement("div")
        const disp3 = document.createElement("div")
        const disp4 = document.createElement("div")
        const disp5 = document.createElement("div")
        disp2.textContent = `${element["title"]}`
        disp3.textContent = `Author: ${element["author"]}`
        disp4.textContent = `${element["no"]} pages`
        disp5.textContent = `${element["status"]}`
        disp1.appendChild(disp2)
        disp1.appendChild(disp3)
        disp1.appendChild(disp4)
        disp1.appendChild(disp5)
        par1.appendChild(disp1)

    });

}


