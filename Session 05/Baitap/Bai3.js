let bookid;
let askbook;
let askbookcount = 0;
let bookname;
let quantitystorage;
let bookidarray = [];
let booknamearray = [];
let quantitycount = 0;
let i;
let quantitystoragearray = [];
do {
    askbook = +prompt("Có bao nhiêu loại sách cần kiểm tra bổ sung hôm nay?(Nhập 0 để thoát)");
    if (askbook === 0) {
        break;
    }
    for (let i = 0; i < askbook; i++) {
        do {
            bookid = prompt("Nhập mã sách")
            bookidarray.push(bookid);
        } while (bookid == null || bookid == "");
        do {
            bookname = prompt("Nhập tên sách");
            booknamearray.push(bookname);
        } while (bookname == null || bookname == "");
        quantitystorage = prompt("Nhập số lượng hiện tại");
        quantitystoragearray.push(quantitystorage);
    }
} while (askbook != 0);
console.log(`Tổng số loại sách đang kiểm tra ${bookidarray.length}`);
for(let i=0;i < bookidarray.length;i++){
    console.log(`${i+1}. Mã:${bookidarray[i]} - Tên:${booknamearray[i]} - Còn:${quantitystoragearray[i]}\n`);
    
}
for (let i = 0; i < quantitystoragearray.length; i++) {
    if (quantitystoragearray[i] <= 5) {
        quantitycount++;
    }
}
console.log(`Số sách tồn kho <= 5 bản : ${quantitycount}`);
for(let i=0;i<quantitystoragearray.length;i++){
    if (quantitystoragearray[i] == 0) {
    console.log(`Số mã sách đã hết hàng ${bookidarray[i]}`);
}
}

