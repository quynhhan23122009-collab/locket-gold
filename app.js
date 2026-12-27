const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];

$("#year").textContent = new Date().getFullYear();

$("#menuToggle").addEventListener("click", () => {
  const nav = $("#mainNav");
  const open = nav.classList.toggle("open");
  $("#menuToggle").setAttribute("aria-expanded", String(open));
});
$$('#mainNav a').forEach(a => a.addEventListener("click", () => {
  $("#mainNav").classList.remove("open");
  $("#menuToggle").setAttribute("aria-expanded", "false");
}));

$$(".choose-plan").forEach(button => button.addEventListener("click", () => {
  $("#planSelect").value = button.dataset.plan;
  $("#order").scrollIntoView({behavior:"smooth"});
}));

$("#orderForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(event.currentTarget).entries());
  const order = {
    id: "LG-" + Date.now().toString().slice(-8),
    ...data,
    createdAt: new Date().toISOString(),
    status: "Mới"
  };

  // DEMO ONLY: lưu trên trình duyệt hiện tại, không phải cơ sở dữ liệu dùng chung.
  const orders = JSON.parse(localStorage.getItem("locketGoldOrders") || "[]");
  orders.unshift(order);
  localStorage.setItem("locketGoldOrders", JSON.stringify(orders));

  $("#formMessage").textContent =
    `Đã ghi nhận yêu cầu demo ${order.id} trên trình duyệt này. Chưa có thanh toán hoặc xác nhận đơn hàng.`;
  event.currentTarget.reset();
});
