let books = ["Nha Gia Kim","Dac Nhan Tam","Tuan Lam Viec 4 Gio"];
let choose;
let newbook;
let borrowbook;
let newinbook;
let newnamebook;
let mid;
do {
    choose = +prompt(`Mời nhập chức năng
        1. Xem danh sách
        2. Nhập sách mới
        3. Mượn sách (Xóa)
        4. Sửa tên sách
        5. Sắp xếp kệ
        0.Thoát`)
    switch (choose) {
        case 1:
            console.log("Tổng số sách trong kho",books.length);
            for(let i=0;i<books.length;i++){
                console.log(`Sách thứ ${i+1}:${books[i]}`);
            }
            break;
        case 2:
            newbook = prompt("Nhập tên sách mới:");
            books.push(newbook);
            alert(`đã thêm sách thành công `)
            break;
        case 3:
            borrowbook = prompt("Nhập tên cuốn sách muốn mượn: ");
            books.indexOf(borrowbook);
            if(borrowbook == -1){
                alert("Không có sách này trong kho")
            }else {
                books.splice(borrowbook,1)
                alert(`Đã cho mượn sách ${borrowbook}`)
            }
            break;
        case 4:
            newinbook = prompt("Nhập tên sách cũ").trim();
            mid = books.indexOf(newinbook);
            if(mid === -1){
                alert("Không có sách này trong kho");
            }else {
                newnamebook = prompt("Nhập tên mới")
                books.splice(mid,1,newnamebook)
            }
            break;
        case 5:
            for(let i=0;i<books.length;i++){
                for(let j=0;j<books.length;j++){
                    if(books[i]>book[j]){
                        let temp = books[i];
                        book[i] = book[j];
                        book[j] = temp;
                    }
                }
            }
            break;
        case 0:
            break;
        default:
            console.log("Vui lòng nhập từ 1-5(0 để thoát)");
            
            break;
    }
} while (choose != 0);