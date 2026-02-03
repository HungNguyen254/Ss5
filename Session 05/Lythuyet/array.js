/* 

I-Mảng là gì: 1 biến lưu nhiều giá trị khác nhau
1,khai báo mảng
từ khóa khai báo biến + tên mảng =[];
let students =[];
2. cách truy cập phần tử trong mảng
+mảng có chỉ số index bắt đầu là 0
+truy cập theo chỉ số index
3.đếm số lượng phần tử trong mảng
4.Thao tác với mảng:
CRUD
-C(Create):Tạo
       +push():thêm phần tử vào cuối mảng 
       +unshift():Thêm phần tử vào đầu mảng
       +splice():thêm phần tử vào vị trí bất kì
            splice(index,deletecount,item,...)
-R (Read):Đọc
-U(Update):Cập nhật
    +cập nhật theo index
    +dùng splice():
-D(delete):Xóa phần tử
        +pop():Xóa phần tử cuối của mảng
        +shift():xóa ở đầu
        +splice():xóa ở vị trí bất kỳ
*/
let number = [1,2,3,4];
console.log(number.length);
let student = ["minh","thu","phương","lan","hồng"];
student.splice(3,1,"hoa")
let score = [];
score.push(5);
score.push(8);
console.log(score);
let course = ["js","html","css"];
for(let i=0;i<course.length;i++){
    console.log("Danh sách các khóa học" + course[i]);
}
