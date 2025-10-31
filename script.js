const div = document.getElementById("cards");
let checks = [];

for (let i = 0; i < 6; i++) {
  const card = document.createElement("div");
  card.className = "card";

  const title = document.createElement("h3");
  title.textContent = `第 ${i + 1} 張卡片`;
  card.appendChild(title);

  const nums = document.createElement("p");
  for (let n = 1; n <= 63; n++) {
    if ((n >> i) & 1) nums.innerHTML += n + " ";
  }
  card.appendChild(nums);

  const box = document.createElement("input");
  box.type = "checkbox";
  box.onchange = show;
  const label = document.createElement("label");
  label.textContent = " 你的數字在這張卡片中嗎？";
  card.appendChild(box);
  card.appendChild(label);

  div.appendChild(card);
  checks.push(box);
}

const ans = document.createElement("h2");
ans.style.textAlign = "center";
ans.textContent = "請勾選出現所想數字的卡片";
document.body.appendChild(ans);

function show() {
  let num = 0;
  for (let i = 0; i < 6; i++) if (checks[i].checked) num += 2 ** i;
  ans.textContent = num ? `你心中想的數字是：${num}` : "請勾選卡片看看！";
}
