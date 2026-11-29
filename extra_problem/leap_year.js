/* Check 2026 is leap_year or not */

function leapYear(year) {
  if (year % 100 !== 0 && year % 4 === 0) {
    return true;
  } else if (year % 400 === 0) {
    return true;
  }
  else{
    return false;
  }
}

const year = leapYear(2026);

console.log(year);
