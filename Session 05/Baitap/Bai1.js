let bookarray =[];
let ask;
let totalcount = 0;
let bookname;
let lengtharray;
let bookcount = 0;
let idcount = 1;
do {
    ask = Number(prompt("Bạn muốn trả bao nhiêu cuốn sách ?(nhap 0 de thoat)"));
if(ask === 0){
    break;
}
for(let i = 0;i < ask;i++){
    bookname = prompt("Nhap ten sach:");
    bookcount++;
    idcount++;
    lengtharray = bookarray.push(bookname);
}
} while (ask != 0);
console.log("tong so sach da tra: "+ bookcount);
console.log("Ten sach");
for(let i = 0;i<lengtharray;i++){
console.log(`${i+1}.${bookarray[i]}\n`);
}

