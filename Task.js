const students = [
    { name: "Aysel", score: 82 },
    { name: "Murad", score: 50 },
    { name: "Leyla", score: 48 },
    { name: "Nihat", score: 60 }
];
function getStudentReport(students){
        const Keçdi=[];
        const kesildi=[];
        let Total=0;
    for(let i=0;i<students.length ; i++) {
            const student= students[i];
            if(student.score>=50){
                Keçdi.push(student.name);
            }else{
                kesildi.push(student.name);
            }
            Total+=student.score;
    }
    let avarag;
    if(students.length===0){
            avarag=null;
    }else{
        avarag=Total/students.length;
    }
    return {
        Keçdi: Keçdi,
        kesildi: kesildi,
        Total: avarag
    };
    } ;
    //console.log(getStudentReport(students));
   // console.log("TEST ÇIXDI");


const books = [
  { id: 1, title: "Clean Code", available: true },
  { id: 2, title: "The Pragmatic Programmer", available: false },
  { id: 3, title: "Refactoring", available: true }
];
    function borrowBook( books,id){
        const book=books.find(b=>b.id===id);
        if(!book){
            return "Kitab tapilmadi";
        }
        if(book.available===false){
            return "Kitab hazirda movcud deyil";
        }
        book.available=false;
        return "Kitab goturulub";
}
function returnBook( books,id){

    const book=books.find(b=>b.id===id);
    if(!book){
        return "Kitab tapilmadi";
    }
    if(book.available===true){
        return "Kitab artiq kitabxanadadir";
    }
    book.available=true;
    return "Kitab qaytarildi";
}
//console.log(borrowBook(books, 1));  
// console.log(borrowBook(books, 1));  
// console.log(returnBook(books, 1));  
// console.log(borrowBook(books, 1));  
//console.log(books);


const products = [
  { id: 1, name: "Gaming Mouse", price: 45, inStock: true },
  { id: 2, name: "Wireless Mouse", price: 65, inStock: false },
  { id: 3, name: "Gaming Keyboard", price: 95, inStock: true },
  { id: 4, name: "Mousepad", price: 15, inStock: true }
];
function searchProducts(products, searchText, maxPrice) {
  const cleanSearch = searchText.trim().toLowerCase();
  const result = [];

  for (let i = 0; i < products.length; i++) {
    const product = products[i];

    const nameMatches = product.name.toLowerCase().includes(cleanSearch);
    const priceOk = product.price <= maxPrice;
    const inStockOk = product.inStock === true;

    if (nameMatches && priceOk && inStockOk) {
      result.push(product);
    }
  }

  return result;
}

console.log(searchProducts(products, " MOUSE ", 50));   
console.log(searchProducts(products, "gaming", 45));    
console.log(searchProducts(products, "", 45));          
console.log(searchProducts(products, "wireless", 100));