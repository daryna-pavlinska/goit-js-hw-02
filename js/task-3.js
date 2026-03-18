function checkForSpam(message) {
  // const contentNumber = parseFloat(content);
  // const paddingNumber = parseFloat(padding);
  // const borderNumber = parseFloat(border);
  // return contentNumber + paddingNumber * 2 + borderNumber * 2;
}

console.log(checkForSpam("Latest technology news")); // false
console.log(checkForSpam("JavaScript weekly newsletter")); // false
console.log(checkForSpam("Get best sale offers now!")); // true
console.log(checkForSpam("Amazing SalE, only tonight!")); // true
console.log(checkForSpam("Trust me, this is not a spam message")); // true
console.log(checkForSpam("Get rid of sPaM emails. Our book in on sale!")); // true
console.log(checkForSpam("[SPAM] How to earn fast money?")); // true