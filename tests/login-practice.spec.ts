//Whole program in one sentence:
//Run a Playwright test that imports test data, extracts a user's email and password,
//generates a login URL for staging, and prints everything to the console 
// (to verify that the test data is correctly wired up).

//Bring in Playwright's test function so I can define and run tests.
import { test } from "@playwright/test";      
//Go to my test-data.ts file and bring in the validUser object and getLoginUrl function.           
import { validUser, getLoginUrl } from "../test-data";  
// Create a test called "test data is wired correctly" and run this function asynchronously 
// (because tests may involve waiting). 
test("test data is wired correctly", async () => {    
  // destructuring! Take the validUser object and pull out the email and password properties into separate variables.  
  const { email, password } = validUser;  
  //Call the getLoginUrl function with "staging" and print the result with the label "URL:".
  console.log("URL:", getLoginUrl("staging"));    
  //Print the user's email I extracted earlier.      
  console.log("Email:", email);       
   //Print the user's password I extracted earlier.                      
  console.log("Password:", password);                  
  // Does it print what you expect? - Yes:) npx playwright test tests/login-practice.spec.ts --project=chromium
});
