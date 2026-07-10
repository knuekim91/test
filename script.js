const orderButton = document.getElementById("order-button");
const summary = document.getElementById("summary");

orderButton.addEventListener("click", () => {
  const coffeeType = document.getElementById("coffee-type").value;
  const size = document.getElementById("size").value;
  const extraShot = document.getElementById("extra-shot").checked;
  const extraSyrup = document.getElementById("extra-syrup").checked;
  const whippedCream = document.getElementById("whipped-cream").checked;

  const extras = [];
  if (extraShot) extras.push("샷 추가");
  if (extraSyrup) extras.push("시럽 추가");
  if (whippedCream) extras.push("휘핑크림");

  const summaryLines = [
    `커피: ${mapCoffeeName(coffeeType)}`,
    `사이즈: ${size}`,
    `추가 옵션: ${extras.length ? extras.join(", ") : "없음"}`,
  ];

  summary.innerHTML = `
    <ul>
      ${summaryLines.map((line) => `<li>${line}</li>`).join("")}
    </ul>
    <p>주문이 완료되었습니다! 감사합니다 ☕</p>
  `;
});

function mapCoffeeName(value) {
  switch (value) {
    case "americano":
      return "아메리카노";
    case "latte":
      return "라떼";
    case "cappuccino":
      return "카푸치노";
    case "mocha":
      return "모카";
    default:
      return "모든 커피";
  }
}
