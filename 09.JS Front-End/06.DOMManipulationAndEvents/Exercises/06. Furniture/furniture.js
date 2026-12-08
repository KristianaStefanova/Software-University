document.addEventListener('DOMContentLoaded', solve);

function solve() {
  const inputForm = document.getElementById("input");
  const shopForm = document.getElementById("shop");
  const tableDataRef = document.querySelector("table tbody");

  inputForm.addEventListener('submit', onSubmit);
  shopForm.addEventListener('submit', onBuyItem);

  function onSubmit(e) {
    e.preventDefault();

    const form = e.target;
    const jsonObj = form.querySelector("textarea").value;

    const data = JSON.parse(jsonObj);
    tableDataRef.querySelectorAll("tr[data-generated]").forEach(row => row.remove());

    data.forEach(el => {
      const tr = createTableRow(el);
      tableDataRef.appendChild(tr);
    });
  }

  function createTableRow(data) {
    const tr = document.createElement("tr");
    tr.dataset.generated = "true";
    const { decFactor, img, name, price } = data;
    const imgTD = createTDElement();
    const imgTag = document.createElement("img");
    imgTag.src = img;
    imgTD.appendChild(imgTag);

    const nameTD = createTDElement("p", name);
    const priceTD = createTDElement("p", price);
    const decorFactorTD = createTDElement("p", decFactor);
    const checkBoxTD = createTDElement();
    const checkBox = document.createElement("input");
    checkBox.type = "checkbox";

    checkBoxTD.appendChild(checkBox);

    tr.appendChild(imgTD);
    tr.appendChild(nameTD);
    tr.appendChild(priceTD);
    tr.appendChild(decorFactorTD);
    tr.appendChild(checkBoxTD);

    return tr;
  }

  function createTDElement(childrenEl, value) {
    const td = document.createElement("td");

    if (childrenEl) {
      const element = document.createElement(childrenEl);
      element.textContent = value;
      td.appendChild(element);
    }

    return td;
  }

  function onBuyItem(e) {
    e.preventDefault();

    const TR = document.querySelectorAll("tbody tr");
    const selectedTR = Array.from(TR).filter(tr => tr.querySelector("input").checked);

    const namesArr = [];
    let totalPrice = 0;
    let totalDecoreFactor = 0;

    selectedTR.forEach(tr => {
      const [imgTD, nameTD, priceTD, decoreFactorTD] = Array.from(tr.children);
      const name = nameTD.children[0].textContent;
      const price = Number(priceTD.children[0].textContent);
      const decoreFactor = Number(decoreFactorTD.children[0].textContent);

      namesArr.push(name);
      totalPrice += price;
      totalDecoreFactor += decoreFactor;
    });

    const averageDecoreFactor = totalDecoreFactor / namesArr.length;

    const output = shopForm.querySelector("textarea");
    output.value = "";
    output.value += `Bought furniture: ${namesArr.join(", ")}\n`;
    output.value += `Total price: ${totalPrice}\n`;
    output.value += `Average decoration factor: ${averageDecoreFactor}`;
  }
}