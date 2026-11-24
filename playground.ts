// Week 2 (Breaking things on purpose)    
const retries: number = 5; // Before: Error: "five" → Type 'string' is not assignable to type 'number'.          
const user = { email: "john@test.com" };
console.log(user.password);
// Error: Property 'password' does not exist on type '{ email: string; }'.
// Fix: add password to the object → const user = { email: "john@test.com", password: "secret" };

// Week 2 (Fix the type errors)
function getTimeout(seconds: number): number {                    
  return seconds * 1000;  // Before: ): string → Error: Type 'number' is not assignable to type 'string'. 
  // Fix: changed return type to number
}

const config = { baseURL: "https://staging.example.com" };
console.log(config.baseURL);  
// Before: baseUrl → Error: Property 'baseUrl' does not exist. Fix: case matters, use baseURL

function printName(name: string) {
  console.log(name);
}
const userName: string | undefined = undefined;
// Before: printName(userName) without a check (if)
// Error: Argument of type 'undefined' is not assignable to parameter of type 'string'.
// Fix: only call printName if userName exists (is not undefined)
if (userName !== undefined) {
  printName(userName);
  }  

// Week 2 (Write test data)
type Product = {                                                    
    name: string;
    price: number;
    inStock: boolean;
};

const product1: Product = {
    name: "Laptop",
    price: 999.99,
    inStock: true       
};
const product2: Product = {
    name: "Headphones",
    price: 49.99,
    inStock: false      
};
function formatPrice(price: number): string {
    return `$${price}`;   // template string `${...}`
    // first $ = dollar sign; ${price} = insert the price → "$999.99"
}
console.log(formatPrice(product1.price)); 
console.log(formatPrice(product2.price)); 

