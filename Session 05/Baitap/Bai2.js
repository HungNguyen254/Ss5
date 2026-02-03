let ask;
let bookarray=[];
let bookexpired;
let bookcount =0;
let lengthcount =0;
let lengtharray;
let stringarray;
do {
    ask = +prompt("Hôm nay có bao nhiêu cuốn sách bị trả muộn? (Nhap 0 de thoat)");
    if(ask === 0){
        break;
    }
    for(let i=0;i<ask;i++){
        bookexpired = prompt("Ten sach bi tra muon");
        bookcount++;
        lengtharray = bookarray.push(bookexpired);
    }
} while (ask != 0);
console.log("Tổng số sách bị trả muộn: "+bookcount);
for(let i = 0;i < lengtharray;i++){
    console.log(`${i+1}-${bookarray[i]}`);
    stringarray = bookarray[i];
    if (stringarray.length > 20){
        lengthcount++;
    }
}
console.log(`Số sách có ký tự nhiều hơn 20: ${lengthcount}`);


