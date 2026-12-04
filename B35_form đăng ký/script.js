
const form = document.getElementById("registerForm");

form.addEventListener("submit", function(event) {

    // Ngăn trang web tải lại
    event.preventDefault();

    // Lấy dữ liệu người dùng
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    const terms = document.getElementById("terms").checked;

    // Lấy vị trí hiển thị lỗi
    const nameError = document.getElementById("nameError");
    const emailError = document.getElementById("emailError");
    const passwordError = document.getElementById("passwordError");
    const termsError = document.getElementById("termsError");
    const successMessage = document.getElementById("successMessage");

    // Xóa thông báo cũ
    nameError.textContent = "";
    emailError.textContent = "";
    passwordError.textContent = "";
    termsError.textContent = "";
    successMessage.style.display = "none";

    let isValid = true;

    // 1. Kiểm tra họ tên
    if (name === "") {
        nameError.textContent = "Vui lòng nhập họ và tên!";
        isValid = false;
    }

    // 2. Kiểm tra email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
        emailError.textContent = "Email không hợp lệ!";
        isValid = false;
    }

    // 3. Kiểm tra mật khẩu
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;

    if (!passwordRegex.test(password)) {
        passwordError.textContent =
            "Mật khẩu phải có ít nhất 8 ký tự, gồm chữ hoa, chữ thường và số!";
        isValid = false;
    }

    // 4. Kiểm tra checkbox
    if (!terms) {
        termsError.textContent =
            "Vui lòng đồng ý với điều khoản!";
        isValid = false;
    }

    // Nếu dữ liệu không hợp lệ thì dừng
    if (!isValid) {
        return;
    }

    // Tạo đối tượng người dùng
    const user = {
        name: name,
        email: email,
        password: password,
        agreedToTerms: terms
    };

    // Lấy dữ liệu đã lưu trong LocalStorage
    let users = JSON.parse(
        localStorage.getItem("users")
    ) || [];

    // Kiểm tra email đã tồn tại
    const emailExists = users.some(
        item => item.email.toLowerCase() === email.toLowerCase()
    );

    if (emailExists) {
        emailError.textContent = "Email này đã được đăng ký!";
        return;
    }

    // Lưu thông tin vào LocalStorage
    users.push(user);

    localStorage.setItem(
        "users",
        JSON.stringify(users)
    );

    // Hiển thị thông báo thành công
    successMessage.textContent =
        "Đăng ký thành công! Chào mừng " + name + "!";

    successMessage.style.display = "block";

    // Xóa nội dung form sau khi đăng ký
    form.reset();

});
