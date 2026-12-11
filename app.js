// ===== Dữ liệu phim =====
const movies = [
  { id: 1, title: "Cuộc Đua Tử Thần", year: 2023, genres: ["Hành động", "Phiêu lưu"], director: "Nguyễn Minh Khoa", cast: ["Trần Hùng", "Lê Thu Hà", "Phạm Quân"], poster: "images/anh1.jpg", description: "Một tay đua huyền thoại buộc phải quay lại đường đua bất hợp pháp để cứu em trai khỏi băng nhóm nguy hiểm." },
  { id: 2, title: "Trái Tim Mùa Thu", year: 2022, genres: ["Tình cảm", "Chính kịch"], director: "Lê Hoài Thương", cast: ["Ngô Thanh Vân", "Võ Anh Tuấn"], poster: "images/anh2.jpg", description: "Hai người xa lạ gặp nhau trong một chuyến tàu mùa thu và thay đổi cuộc đời nhau mãi mãi." },
  { id: 3, title: "Thám Tử Bóng Đêm", year: 2024, genres: ["Hình sự", "Hành động"], director: "Đặng Quốc Bảo", cast: ["Hoàng Nam", "Kiều Trang", "Bùi Long"], poster: "images/anh3.jpg", description: "Vị thám tử già lần theo chuỗi vụ án bí ẩn xảy ra mỗi khi trăng tròn trong thành phố không ngủ." },
  { id: 4, title: "Nhiệm Tinh Cuối Cùng", year: 2021, genres: ["Khoa học viễn tưởng", "Phiêu lưu"], director: "Vũ Thiên Ân", cast: ["Đỗ Khánh", "Mai Phương", "Trịnh Vũ"], poster: "images/anh4.jpg", description: "Phi hành đoàn tìm kiếm hành tinh mới cho nhân loại khi Trái Đất sắp diệt vong." },
  { id: 5, title: "Ngôi Nhà Ma Ám", year: 2023, genres: ["Kinh dị", "Bí ẩn"], director: "Phan Gia Huy", cast: ["Lý Nhã Uyên", "Tạ Đức"], poster: "images/anh5.jpg", description: "Gia đình nhỏ chuyển đến căn nhà cổ và dần phát hiện bí mật đáng sợ ẩn sau những bức tường." },
  { id: 6, title: "Tiếng Cười Nội và Bé", year: 2020, genres: ["Hoạt hình", "Hài"], director: "Trương Mỹ Linh", cast: ["Lồng tiếng: Bảo Ngọc", "Lồng tiếng: Quốc Cường"], poster: "images/anh6.jpg", description: "Chú gấu nhỏ rời khu rừng để đi tìm tiếng cười đã mất của cả làng." },
  { id: 7, title: "Trận Chiến Cuối Cùng", year: 2019, genres: ["Hành động", "Chiến tranh"], director: "Hồ Đăng Khoa", cast: ["Nguyễn Tuấn Kiệt", "Lâm Bảo Châu", "Vương Hải"], poster: "images/anh7.jpg", description: "Đơn vị biệt kích bị mắc kẹt sau chiến tuyến phải giữ vững trận địa đến phút cuối." },
  { id: 8, title: "Tuần Trăng Mật Hỗn Loạn", year: 2022, genres: ["Hài", "Tình cảm"], director: "Cao Thị Mai", cast: ["Nhật Kim Anh", "Tuấn Trần"], poster: "images/anh8.jpg", description: "Cặp đôi mới cưới phát hiện chuyến du lịch mơ ước lại trùng lịch với cả hai bên gia đình." },
  { id: 9, title: "Vùng Đất Linh Hồn", year: 2024, genres: ["Giả tưởng", "Phiêu lưu"], director: "Dương Anh Tú", cast: ["Hà Vy", "Lê Khôi", "Ngọc Trinh"], poster: "images/anh9.jpg", description: "Cô bé bước qua chiếc gương cổ và lạc vào vương quốc cần cứu khỏi lời nguyền." },
  { id: 10, title: "Tội Ác Hoàn Hảo", year: 2021, genres: ["Hình sự", "Bí ẩn"], director: "Nguyễn Minh Khoa", cast: ["Trần Hùng", "Kiều Trang"], poster: "images/anh10.jpg", description: "Một vụ án không dấu vết khiến cảnh sát nghi ngờ chính người bạn thân nhất của mình." },
  { id: 11, title: "Cô Gái Từ Quá Khứ", year: 2018, genres: ["Chính kịch", "Bí ẩn"], director: "Lê Hoài Thương", cast: ["Ngô Thanh Vân", "Bùi Long", "Mai Phương"], poster: "images/anh11.jpg", description: "Người phụ nữ trở về quê hương và đối diện với bí mật gia đình bị chôn vùi suốt 30 năm." },
  { id: 12, title: "Trại Giam Hạnh Phúc", year: 2025, genres: ["Khoa học viễn tưởng", "Hành động"], director: "Vũ Thiên Ân", cast: ["Đỗ Khánh", "Phạm Quân", "Hà Vy"], poster: "images/anh12.jpg", description: "Cuộc rượt đuổi xuyên thiên hà để ngăn chặn vũ khí có thể xóa sổ cả một dải ngân hà." }
];

// ===== DOM =====
const grid = document.getElementById("movie-grid");
const genreList = document.getElementById("genre-list");
const searchInput = document.getElementById("search-input");
const resultCount = document.getElementById("result-count");
const resetBtn = document.getElementById("reset-btn");
const modal = document.getElementById("modal");
const modalBody = document.getElementById("modal-body");
const themeToggle = document.getElementById("theme-toggle");

// ===== Tiện ích =====
// Bỏ dấu tiếng Việt để tìm kiếm thuận tiện hơn
const normalize = (s) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d");

// Debounce: chỉ chạy hàm sau khi ngừng gõ `delay` ms
function debounce(fn, delay = 400) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
}

// ===== Hiển thị phim =====
function renderMovies(list) {
  grid.innerHTML = "";
  resultCount.textContent = `Hiển thị ${list.length} / ${movies.length} phim`;
  if (list.length === 0) {
    grid.innerHTML = '<p class="empty">Không tìm thấy phim phù hợp 😢</p>';
    return;
  }
  list.forEach((m) => {
    const card = document.createElement("article");
    card.className = "movie-card";
    card.tabIndex = 0;
    card.innerHTML = `
      <img src="${m.poster}" alt="Poster ${m.title}" loading="lazy">
      <div class="movie-info"><h3>${m.title}</h3><span>${m.year}</span></div>`;
    card.addEventListener("click", () => openModal(m));
    card.addEventListener("keydown", (e) => { if (e.key === "Enter") openModal(m); });
    grid.appendChild(card);
  });
}

// ===== Tự động tạo checkbox thể loại =====
function renderGenres() {
  const genres = [...new Set(movies.flatMap((m) => m.genres))].sort((a, b) => a.localeCompare(b, "vi"));
  genreList.innerHTML = genres.map((g) =>
    `<label><input type="checkbox" value="${g}"> ${g}</label>`).join("");
  genreList.addEventListener("change", applyFilters);
}

// ===== Lọc đồng thời (thể loại + tìm kiếm) =====
function applyFilters() {
  const selected = [...genreList.querySelectorAll("input:checked")].map((c) => c.value);
  const keyword = normalize(searchInput.value.trim());
  const result = movies.filter((m) => {
    const okGenre = selected.length === 0 || m.genres.some((g) => selected.includes(g));
    const okName = normalize(m.title).includes(keyword);
    return okGenre && okName;
  });
  renderMovies(result);
}

searchInput.addEventListener("input", debounce(applyFilters, 400));
resetBtn.addEventListener("click", () => {
  searchInput.value = "";
  genreList.querySelectorAll("input").forEach((c) => (c.checked = false));
  applyFilters();
});

// ===== Modal =====
function openModal(m) {
  modalBody.innerHTML = `
    <img src="${m.poster}" alt="Poster ${m.title}">
    <div>
      <h2>${m.title} (${m.year})</h2>
      <div>${m.genres.map((g) => `<span class="tag">${g}</span>`).join("")}</div>
      <p><strong>Đạo diễn:</strong> ${m.director}</p>
      <p><strong>Diễn viên:</strong> ${m.cast.join(", ")}</p>
      <p><strong>Nội dung:</strong> ${m.description}</p>
    </div>`;
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}
function closeModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}
document.getElementById("modal-close").addEventListener("click", closeModal);
modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeModal(); });

// ===== Light/Dark mode + localStorage =====
function setTheme(dark) {
  document.body.classList.toggle("dark-mode", dark);
  themeToggle.checked = dark;
  try { localStorage.setItem("theme", dark ? "dark" : "light"); } catch (e) {}
}
themeToggle.addEventListener("change", () => setTheme(themeToggle.checked));
let saved = null;
try { saved = localStorage.getItem("theme"); } catch (e) {}
setTheme(saved === "dark");

// ===== Khởi chạy =====
renderGenres();
renderMovies(movies);
