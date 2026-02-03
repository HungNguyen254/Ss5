let bookid;
let bookask;
let bookname;
let bookstatus;
let bookidarray = [];
let booknamearray = [];
let bookstatusarray = [];
let idchange;
let statechange;
let deletebook;
let deleteb;
let status = {
    1: "Hỏng nhẹ",
    2: "Hỏng nặng",
    3: "cần sửa hết",
    4: "Đã sửa xong",
    5: "Loại bỏ"
}
let choose;
do {
    bookask = +prompt("Có bao nhiêu cuốn sách cần kiểm tra tình trạng hôm nay?(nhập 0 để thoát) ");
    if (bookask === 0) {
        break;
    }
    for (let i = 0; i < bookask; i++) {
        do {
            bookid = prompt("Nhập mã sách: ");
            bookidarray.push(bookid);
        } while (bookid == null || bookid == "");
        do {
            bookname = prompt("Nhập tên sách");
            booknamearray.push(bookname);
        } while (bookname == null || bookname == "");
        bookstatus = +prompt("Nhập tình trạng ban đầu\n 1-Hỏng nhẹ\n 2-Hỏng nặng\n 3-Cần sửa gấp");
        bookstatusarray.push(bookstatus);
    }
} while (bookask != 0);
do {
    choose = +prompt(`Menu chức năng
        1: Sửa tình trạng một cuốn sách
        2: Loại bỏ (xóa) một cuốn sách khỏi danh sách
        0: Kết thúc và in báo cáo cuối`)
    switch (choose) {
        case 1:
            idchange = prompt("Nhập mã sách muốn sửa")
            statechange=bookidarray.indexOf(idchange);
            if(statechange === -1){
                alert("Không tìm thấy mã sách")
            }else{
                bookstatus = +prompt("Nhập tình trạng ban đầu\n 1-Hỏng nhẹ\n 2-Hỏng nặng\n 3-Cần sửa gấp\n 4-Đã sửa xong\n 5-Loại bỏ");
                bookstatusarray.push(bookstatus);
            }
            for (let i = 0; i < bookidarray.length; i++) {
    console.log(`${i + 1}. ${bookidarray[i]} - ${booknamearray[i]} - ${status[bookstatusarray[i]]}`);
}
            break;
        case 2:
            deletebook = prompt("Nhập mã sách cần xóa:").trim();
           deleteb = bookidarray.indexOf(deletebook)
            if(deleteb === -1){
                alert("Không tìm thấy mã sách")
            }else {
                bookidarray.splice(deleteb,1);
                booknamearray.splice(deleteb,1);
                bookstatusarray.splice(deleteb,1)
            }
        case 0:
            break;
        default:
            alert("Nhập từ 1-2")
            break;
    }
} while (choose !=0);
console.log(`danh sách hiện tại(${bookidarray.length} cuốn)`);
for (let i = 0; i < bookidarray.length; i++) {
    console.log(`${i + 1}. ${bookidarray[i]} - ${booknamearray[i]} - ${status[bookstatusarray[i]]}`);

}
