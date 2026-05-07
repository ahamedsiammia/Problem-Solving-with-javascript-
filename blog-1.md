## Why is any labeled a "type safety hole," and why is unknown the safer choice for handling unpredictable data? Explain the concept of type narrowing.

## ANS ==>
any হলো এমন একটি type যেখানে TypeScript কোনো type checking করে না এবং যেকোনো ধরনের value assign ও use করতে দেয়। any type checking করে না বলে any কে type safety hole বলা
any কোনো ধরনের type check করে না করায় এতে সর ধরনের oprations করা যায়। যেমন map,forEach,toUpperCase,toLoareCase সহ আরো অনেক। any এই type check না করার কারনে program এর রান টাইমে error হওয়ার সম্ববনা থাকে ।

কিন্তু unknown হলো এমন একটি type যেখানে যেকোনো value রাখা যায় কিন্তু use করার আগে তার type check করতে হয়। unknown কম্পাইল করার আগে type check করে বলে unknown safe.

Type Narrowing হলো type check করে unknown type কে specific type-এ পরিণত করার process.