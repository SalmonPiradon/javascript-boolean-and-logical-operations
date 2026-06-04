// Exercise #2: Promotion Conditions

// Start coding here
let lastMonthPaidMoreThan4000;
let isWeekday;
let hasBoughtProductFromITCategory;
let hasAttendedDiscountEvent;
let isPlatinum;

let hasPromotion;
hasPromotion = (lastMonthPaidMoreThan4000 && isWeekday && !hasAttendedDiscountEvent && !hasPromotion) || isPlatinum;

//John
lastMonthPaidMoreThan4000 = true;
isWeekday = true;
hasBoughtProductFromITCategory = false;
hasAttendedDiscountEvent = true;
isPlatinum = false;

hasPromotion = (true && true && !false && !true) || false;
console.log(hasPromotion);
