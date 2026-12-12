/* 
⚠️ Function Name Must be gonoVote()
আসন্ন গণভোটের ফলাফল বিশ্লেষণের জন্য তোমাকে একটি দায়িত্ব দেওয়া হয়েছে। ভোটের ডাটাগুলো একটি Array-তে জমা করা হয়েছে যেখানে ভোটারদের মতামত "ha" অথবা "na" হিসেবে আছে। তোমার কাজ হলো একটি ফাংশন তৈরি করা যা ভোট গণনা করবে এবং দেখবে "ha" ভোট সংখ্যাগরিষ্ঠ (Majority) কি না।
ফাংশনের কাজ: ফাংশনটি ইনপুট হিসেবে একটি Array নেবে এবং ভোটের সংখ্যার ওপর ভিত্তি করে একটি Boolean (true/false) অথবা equal (string) রিটার্ন করবে।
📥 Input:
ইনপুট হবে একটি Array। যেমন: ["ha", "na", "ha"]


🚀 Output:
যদি "ha" সংখ্যা "na" এর বেশি → true
যদি "ha" সংখ্যা "na" এর সমান → “equal”
অন্যথায় → false


🚩 Challenge:
যদি ইনপুটটি একটি Array না হয় (যেমন: String, Number বা Object), তবে আউটপুট হিসেবে Invalid রিটার্ন করতে হবে।

*/

function gonoVote(array) {

  if (!Array.isArray(array)) {
    return "Invalid";
  } 

  else {
    let haSum = 0;
    let naSum = 0;

    for (let item of array) {

      if (item === "ha") {
        haSum++;
      } 
      
      else if(item === 'na') {
        naSum++;
      }

      else{
        return 'invalid';
      }
    }

    if (haSum === naSum) {
      return 'equal';
    } 
    
    else if (haSum > naSum) {
      return true;
    } 
    
    else {
      return false;
    }
  }
}


let result = gonoVote(["ha", "ha", "na", "na"]);
console.log(result);