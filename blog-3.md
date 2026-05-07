## How do Generics allow you to build reusable components and functions that stay strictly typed regardless of the data structures passed in?

## ==>
Generics হলো TypeScript-এর এমন একটি feature, যা type কে flexible ও reusable করে এবং পরে প্রয়োজন অনুযায়ী type নির্ধারণ করতে দেয়।

Generics এমন একটি system যেখানে function class বা component এর type আগে fixed না করে পরে decide করা যায়। এর ফলে একই code বিভিন্ন ধরনের data এর সাথে reuse করা যায়।

আবার Generics type কে dynamic করলেও TypeScript input এর type মনে রাখে। তাই ভুল type use করলে error দেখায় এবং type safety বজায় থাকে।