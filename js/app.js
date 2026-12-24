// thong tin san pham
var ten = ["Cà phê sữa đá", "Matcha Latte", "Bánh Tiramisu"];
var gia = [35000, 55000, 65000];

var anh = [
    "assets/images/item-01.jpg",
    "assets/images/item-02.jpg",
    "assets/images/item-03.jpg"
];

// gio hang luc dau rong
var giohang = [];

// doi so tien thanh chu
function hienthitien(tien) {
    return tien.toLocaleString("vi-VN") + " đ";
}

// them san pham
function them(id) {
    var co = false;

    for (var i = 0; i < giohang.length; i++) {
        if (giohang[i].id == id) {
            giohang[i].soluong = giohang[i].soluong + 1;
            co = true;
            break;
        }
    }

    if (co == false) {
        var sp = {
            id: id,
            soluong: 1
        };

        giohang.push(sp);
    }

    hienthigio();
}

// hien thi gio hang
function hienthigio() {
    var bang = document.getElementById("danhsachgio");
    bang.innerHTML = "";

    var tong = 0;
    var soluong = 0;

    for (var i = 0; i < giohang.length; i++) {
        var sp = giohang[i];
        var id = sp.id;

        var thanhtien = gia[id] * sp.soluong;

        tong = tong + thanhtien;
        soluong = soluong + sp.soluong;

        bang.innerHTML = bang.innerHTML +
            "<tr>" +
            "<td><img src='" + anh[id] + "'>" + ten[id] + "</td>" +
            "<td>" + hienthitien(gia[id]) + "</td>" +
            "<td>" +
            "<button onclick='giam(" + i + ")'>-</button> " +
            sp.soluong +
            " <button onclick='tang(" + i + ")'>+</button>" +
            "</td>" +
            "<td>" + hienthitien(thanhtien) + "</td>" +
            "<td><button class='nutxoa' onclick='xoa(" + i + ")'>Xóa</button></td>" +
            "</tr>";
    }

    document.getElementById("tongtien").innerText = hienthitien(tong);
    document.getElementById("soluonggio").innerText = soluong;
}

// tang so luong
function tang(i) {
    giohang[i].soluong = giohang[i].soluong + 1;
    hienthigio();
}

// giam so luong
function giam(i) {
    if (giohang[i].soluong > 1) {
        giohang[i].soluong = giohang[i].soluong - 1;
    }

    hienthigio();
}

// xoa mot san pham
function xoa(i) {
    giohang.splice(i, 1);
    hienthigio();
}

// xoa toan bo gio hang
function xoagiohang() {
    giohang = [];
    hienthigio();
}

// kiem tra dat hang
document.getElementById("formdathang").onsubmit = function(e) {
    e.preventDefault();

    var hoten = document.getElementById("hoten").value.trim();
    var email = document.getElementById("email").value.trim();
    var sdt = document.getElementById("sdt").value.trim();

    if (hoten == "") {
        alert("Bạn chưa nhập họ tên!");
        return;
    }

    if (email == "" || !document.getElementById("email").checkValidity()) {
        alert("Email không hợp lệ!");
        return;
    }

    if (!/^[0-9]{10}$/.test(sdt)) {
        alert("Số điện thoại phải có 10 chữ số!");
        return;
    }

    if (giohang.length == 0) {
        alert("Giỏ hàng đang trống!");
        return;
    }

    alert("Đặt hàng thành công! Cảm ơn " + hoten);

    giohang = [];
    hienthigio();

    document.getElementById("formdathang").reset();
};

// hien thi gio hang khi mo trang
hienthigio();