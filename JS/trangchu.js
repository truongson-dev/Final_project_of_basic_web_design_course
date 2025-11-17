// Xử lý form tìm kiếm
document.querySelector('.booking-form').addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Tính năng tìm kiếm đang phát triển!');
});
// Nút mũi tên

document.addEventListener('DOMContentLoaded', function() {
    const cards = document.querySelectorAll('.nearby-card');
    const leftBtn = document.querySelector('.nearby-arrow.left');
    const rightBtn = document.querySelector('.nearby-arrow.right');
    const showCount = 3; // Số sản phẩm hiển thị cùng lúc
    let start = 0;

    function updateCards() {
        cards.forEach((card, i) => {
            if (i >= start && i < start + showCount) {
                card.style.display = 'flex';
            } else {
                card.style.display = 'none';
            }
        });
        // Ẩn/hiện nút nếu ở đầu/cuối danh sách
        leftBtn.disabled = start === 0;
        rightBtn.disabled = start + showCount >= cards.length;
    }

    updateCards();

    rightBtn.addEventListener('click', function() {
        if (start + showCount < cards.length) {
            start++;
            updateCards();
        }
    });

    leftBtn.addEventListener('click', function() {
        if (start > 0) {
            start--;
            updateCards();
        }
    });
});

// Slider review tự động chuyển động qua lại
// (Bắt đầu đoạn script xử lý file Excel)
var gk_isXlsx = false; // Biến kiểm tra có phải file Excel không
var gk_xlsxFileLookup = {}; // Đối tượng lưu thông tin file Excel đã nạp
var gk_fileData = {}; // Đối tượng lưu dữ liệu file

// Hàm kiểm tra một ô có dữ liệu hay không
function filledCell(cell) {
  return cell !== '' && cell != null;
}

// Hàm nạp dữ liệu file
function loadFileData(filename) {
  // Nếu là file Excel và đã có trong lookup
  if (gk_isXlsx && gk_xlsxFileLookup[filename]) {
    try {
      // Đọc file Excel từ dữ liệu base64
      var workbook = XLSX.read(gk_fileData[filename], { type: 'base64' });
      var firstSheetName = workbook.SheetNames[0]; // Lấy tên sheet đầu tiên
      var worksheet = workbook.Sheets[firstSheetName]; // Lấy sheet đầu tiên

      // Chuyển sheet thành mảng JSON, loại bỏ dòng trống
      var jsonData = XLSX.utils.sheet_to_json(worksheet, { header: 1, blankrows: false, defval: '' });
      // Lọc bỏ các dòng mà tất cả ô đều rỗng
      var filteredData = jsonData.filter(row => row.some(filledCell));

      // Tìm dòng tiêu đề (header) dựa trên số ô có dữ liệu
      var headerRowIndex = filteredData.findIndex((row, index) =>
        row.filter(filledCell).length >= filteredData[index + 1]?.filter(filledCell).length
      );
      // Nếu không tìm được hoặc vượt quá 25 dòng đầu, mặc định lấy dòng đầu tiên
      if (headerRowIndex === -1 || headerRowIndex > 25) {
        headerRowIndex = 0;
      }

      // Chuyển dữ liệu đã lọc thành CSV
      var csv = XLSX.utils.aoa_to_sheet(filteredData.slice(headerRowIndex));
      csv = XLSX.utils.sheet_to_csv(csv, { header: 1 });
      return csv;
    } catch (e) {
      console.error(e);
      return "";
    }
  }
  // Nếu không phải file Excel, trả về dữ liệu gốc hoặc chuỗi rỗng
  return gk_fileData[filename] || "";
}