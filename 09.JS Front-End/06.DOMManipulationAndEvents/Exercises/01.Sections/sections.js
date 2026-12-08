document.addEventListener('DOMContentLoaded', solve);

function solve() {
   const formRef = document.getElementById("task-input");
   const divContentRef = document.getElementById("content");
   
   formRef.addEventListener('submit', onSubmit);
   
   function onSubmit(e) {

      e.preventDefault();
      divContentRef.innerHTML = "";

      const data = e.currentTarget.children[0].value.split(", ");
      data.forEach(title => {
         
         const div = document.createElement("div");
         const p = document.createElement("p");
         p.textContent = title;
         p.style.display = "none";
         div.addEventListener("click", onClick)
         div.appendChild(p);
         divContentRef.appendChild(div);

      })
   }

   function onClick(e) {
      
      const p = e.currentTarget.children[0];
      const currentState = p.style.display;
      p.style.display = currentState === "block" ? "none" : "block";
   }
}