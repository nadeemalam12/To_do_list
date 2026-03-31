 document.addEventListener("DOMContentLoaded", function () {
     let search = document.querySelector("#s1");
     let text = document.querySelector("#s2");
     let button = document.querySelector("#s3");
     let list = document.querySelector("#s4");
        // let src =document.querySelector("img");

        button.addEventListener("click", function () {
        let addtext = text.value.trim();
        if (addtext == "") return;
        let listitem = document.createElement("li");
        listitem.innerHTML = `
         <div id="strike"> 
         <div id="strikebtn"></div>
         <div><input type="text" class="g" value="${addtext}" disabled></div>
        <div id="ed">
        <input type="button" id="edit" value="Edit"> 
        <input type="button" id="del" value="Delete">
        </div>
         <div id="dotbox">
          <div class="dot"></div><div class="dot"></div><div class="dot"></div>
            </div>
            </div>`;
            listitem.classList.add('li');
            list.appendChild(listitem);
            text.value = "";

            // strike to text:
             listitem.querySelector("#strikebtn").addEventListener("click", function () {
             const spanText = listitem.querySelector(".g");
             spanText.style.textDecoration = spanText.style.textDecoration === "line-through" ? "none" : "line-through";
             });

             listitem.querySelector("#edit").addEventListener('click', () => {
             listitem.querySelector(".g").disabled = false;
             });

             listitem.querySelector(".g").addEventListener("change", function () {
             listitem.querySelector('.g').disabled = true;
                 });

             listitem.querySelector("#del").addEventListener("click", function () {
              listitem.remove();
                }); 

                search.addEventListener('input', function (e) {
                    const searchStr = e.target.value.toLowerCase();
                    const items = list.querySelectorAll('li');

                    items.forEach(item => {
                        const textInput = item.querySelector(".g");
                        if (textInput.value.toLowerCase().includes(searchStr)) {
                            item.style.display = ''; // Show item
                        } else {
                            item.style.display = 'none'; // Hide item
                        }
                    });
                });
                
                listitem.querySelector(".scr")

                listitem.querySelector("#dotbox").addEventListener("click", function () {
                    let btnr = listitem.querySelector("#ed");
                    btnr.style.visibility = btnr.style.visibility === "visible" ? "hidden" : "visible";
                });
            });
        });
    

    