## How do the four pillars of OOP—Inheritance, Polymorphism, Abstraction, and Encapsulation—help manage logic and reduce complexity in large-scale TypeScript projects?


## ANS ==> 
OOP এর পূর্ণরুপ হলো অবজেক্টওরিয়েন্টেড প্রোগ্রামিং। এটি এমন একটি programming paradigm যেখানে object এবং class ব্যবহার করে real-life জিনিসের মতো করে program design করা হয়। এর চারটি পিলার আছে যথা -
1.Inheritance
2.Polymorphism
3.Abstraction
4.Encapsulation

## 1.Inheritance
Inheritance বা উত্তরাধিকার হলো অবজেক্টওরিয়েন্টেড প্রোগ্রামিং এর এমন একটা বৈশিষ্ট্য যেখানে একটা ক্লাস এর সব প্রোপার্টি আর মেথড  অন্য একটা চাইল্ড ক্লাস কে উত্তরাধিকার সূত্রে দিতে পারে। ফলে code reuse কারা যায় এবং একই logic বারবার লিখতে হয় না।

## 2.Polymorphism
Polymorphism একই method-কে different object এর জন্য different ভাবে কাজ করতে দেয়। ফলে একই interface বা method use করেও বিভিন্ন ধরনের behavior handle করা যায়। এতে code flexible এবং scalable হয়।

## 3.Abstraction
Abstraction complex internal logic hide করে শুধু প্রয়োজনীয় functionality expose করে। ফলে developer কে সব internal details নিয়ে ভাবতে হয় না এবং system এর complexity কমে যায়।


## 4.Encapsulation
Encapsulation হলো অবজেক্টওরিয়েন্টেড প্রোগ্রামিং এর প্রথম পিলার। এটি ডাটা আর প্রোপার্টি নিয়ে কাজ করে এমন মেথডগুলোকে একটি ক্লাসের ভেতরে একসাথে বাঁধা হয় আর বাইরের কোড থেকে সরাসরি ডাটা ম্যানিপুলেট করা বন্ধ করে দেওয়া হয়। ফলে ক্লাস এর ভিতরে রাখা ডাটা লোকিয়ে থাকে।