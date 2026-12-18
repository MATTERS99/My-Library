
const par = document.querySelector("main");
const par1 = document.querySelector(".My_Books")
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




const btn = document.querySelector("button")
const forme = document.querySelector("#form")
const event1 = forme.addEventListener("submit", (event) => {
    const check = document.querySelector("#status")
    const aut = document.querySelector("#Author").value;
    const titl = document.querySelector("#title").value;
    const noo = document.querySelector("#no").value;
    event.preventDefault()
    if (check.checked) {
        let status1 = "Read"
        assign(aut, titl, noo, status1)
    }
    else {
        let status1 = "Not read"
        assign(aut, titl, noo, status1)
    }

})


function assign(author, title, no, status1) {
    const book = new Book(author, title, no, status1);
    L.push(book)
    display(L)

}

function display(L) {


    par1.innerHTML = ""
    // const erase=document.querySelector("#form input")
    // erase.value=""
    document.querySelector("#form").reset();
    L.forEach(element => {
        const disp1 = document.createElement("article");
        disp1.dataset.id = element.id;
        const disp2 = document.createElement("div")
        const disp3 = document.createElement("div")
        const disp4 = document.createElement("div")
        const disp5 = document.createElement("div")
        const disp6 = document.createElement("button")
        const disp7 = document.createElement("button")


        disp6.classList.add("remove")
        disp6.textContent = "Remove"
        disp7.classList.add("toggle")

        disp2.textContent = `${element["title"]}`
        disp3.textContent = `Author: ${element["author"]}`
        disp4.textContent = `${element["no"]} pages`
        disp5.textContent = `${element["status1"]}`
        if (disp5.textContent === "Read") {
            disp7.textContent = "Mark as unread"
        } else {
            disp7.textContent = "Mark as read"
        }

        disp1.appendChild(disp2)
        disp1.appendChild(disp3)
        disp1.appendChild(disp4)
        disp1.appendChild(disp5)
        disp1.appendChild(disp6)
        disp1.insertBefore(disp7, disp6)
        par1.appendChild(disp1)

    });

    const removeb = document.querySelectorAll(".remove")
    Array.from(removeb).forEach(element => {
        element.addEventListener("click", () => {
            const id = element.parentElement.dataset.id;
            const index = L.findIndex(book => book.id === id);
            L.splice(index, 1);
            display(L);

        })
    })
    const toggle1 = document.querySelectorAll(".toggle")
    Array.from(toggle1).forEach(element => {
        element.addEventListener("click", () => {
            const id = element.parentElement.dataset.id;
            let result=L.find(item => item.id === id)

            if (result.status1 === "Read") {
                result.status1 = "Not Read"

            }
            else {
                result.status1 = "Read"

            }
            display(L)
        }
            )
})
    
    




}


