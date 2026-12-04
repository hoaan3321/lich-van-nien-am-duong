const HTML = `<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Chính sách quyền riêng tư — Lịch Vạn Niên Âm Dương</title>
<style>
  body { margin: 0; background: #f7f3ec; color: #2b2320; font-family: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; line-height: 1.6; }
  main { max-width: 720px; margin: 0 auto; padding: 32px 20px 48px; }
  h1 { color: #a31621; font-size: 1.5rem; margin-bottom: 4px; }
  h2 { font-size: 1.1rem; margin-top: 28px; }
  .updated { color: #6b5d54; font-size: 0.95rem; }
</style>
</head>
<body>
<main>
  <h1>Chính sách quyền riêng tư</h1>
  <p class="updated">Ứng dụng Lịch Vạn Niên Âm Dương — cập nhật ngày 04/12/2026</p>

  <h2>Thu thập dữ liệu</h2>
  <p>Ứng dụng không yêu cầu đăng ký tài khoản và không thu thập dữ liệu cá nhân cho nhà phát triển. Ghi chú và lịch hẹn do người dùng tạo chỉ lưu trên chính thiết bị của người dùng, không gửi lên máy chủ.</p>
  <p>Tính năng thời tiết: khi người dùng bấm nút vị trí, tọa độ hiện tại của thiết bị được gửi tới dịch vụ thời tiết Open-Meteo để lấy dự báo tại nơi đó; nhà phát triển không lưu trữ tọa độ này. Người dùng cũng có thể chọn thành phố có sẵn thay cho vị trí thật.</p>

  <h2>Cách ứng dụng hoạt động</h2>
  <p>Mọi tính toán lịch (lịch âm dương, can chi, giờ hoàng đạo, ngày lễ, 24 tiết khí và đổi ngày âm dương) đều thực hiện ngay trên thiết bị của người dùng. Ứng dụng không sử dụng cookie theo dõi hay công cụ phân tích hành vi người dùng.</p>

  <h2>Nhật ký máy chủ</h2>
  <p>Nhà cung cấp hạ tầng lưu trữ trang web (Vercel) có thể ghi nhật ký kỹ thuật tiêu chuẩn của máy chủ, ví dụ địa chỉ IP và thời gian truy cập, theo chính sách của nhà cung cấp đó. Nhà phát triển không sử dụng các nhật ký này để nhận diện người dùng.</p>

  <h2>Liên hệ</h2>
  <p>Người dùng có thể liên hệ nhà phát triển qua thông tin liên hệ được công bố trên trang ứng dụng tại Google Play.</p>

  <h2>Thay đổi chính sách</h2>
  <p>Chính sách này có thể được cập nhật khi ứng dụng thay đổi. Bản cập nhật mới nhất luôn được đăng tại trang này.</p>
</main>
</body>
</html>`;

module.exports = (req, res) => {
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('Cache-Control', 'public, max-age=3600');
  res.status(200).send(HTML);
};
